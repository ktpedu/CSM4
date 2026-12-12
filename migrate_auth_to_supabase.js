/**
 * Admin CLI: Migrate all users in public.users to Supabase Auth (auth.users)
 * and link auth_id back to public.users.
 *
 * Prerequisites:
 *   1. Run supabase_security_migration.sql in Supabase Dashboard -> SQL Editor first.
 *   2. Ensure .env contains SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (NEVER commit .env).
 *   3. Run locally: node migrate_auth_to_supabase.js
 *
 * Outputs student_credentials_private.csv locally (gitignored) for teacher distribution.
 */
require('dotenv').config();
const fs = require('fs');
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const EMAIL_DOMAIN = process.env.CSM4_AUTH_DOMAIN || 'csm4.wny.ac.th';

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('ERROR: Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const SYNC_STUDENT_PASSWORDS = process.argv.includes('--sync-student-passwords');

function generateInitialPassword(role, username) {
  if (role === 'teacher' || role === 'admin') {
    return 'CSM4#' + crypto.randomBytes(6).toString('base64url');
  }
  // Matches student ID on login form (padded internally with @csm4 to satisfy Supabase Auth 6-char min)
  const clean = String(username || '').trim();
  return clean.length < 6 ? `${clean}@csm4` : clean;
}

async function run() {
  console.log('Fetching users from public.users...');
  const { data: users, error } = await supabase
    .from('users')
    .select('id, username, full_name, role, class_room, auth_id')
    .order('role', { ascending: true })
    .order('class_room', { ascending: true })
    .order('username', { ascending: true });

  if (error) {
    console.error('Failed to read public.users:', error.message);
    process.exit(1);
  }

  console.log(`Found ${users.length} users. Provisioning Supabase Auth accounts...`);
  const csvRows = ['username,email,full_name,role,class_room,initial_password,status'];

  // Fetch existing auth users once to avoid duplicates
  const existingByEmail = new Map();
  let page = 1;
  while (true) {
    const { data: listData, error: listErr } = await supabase.auth.admin.listUsers({ page, perPage: 1000 });
    if (listErr) throw listErr;
    for (const au of (listData.users || [])) {
      if (au.email) existingByEmail.set(au.email.toLowerCase(), au);
    }
    if (!listData.users || listData.users.length < 1000) break;
    page++;
  }

  let created = 0;
  let linked = 0;
  let failed = 0;

  for (const u of users) {
    const username = String(u.username || '').trim();
    if (!username) continue;
    const email = `${username.toLowerCase()}@${EMAIL_DOMAIN}`;

    try {
      let authUser = existingByEmail.get(email);
      let initialPassword = '(already exists - unchanged)';
      let status = 'linked_existing';

      if (!authUser) {
        initialPassword = generateInitialPassword(u.role, username);
        const { data: createdData, error: createErr } = await supabase.auth.admin.createUser({
          email,
          password: initialPassword,
          email_confirm: true,
          app_metadata: { role: u.role, username },
          user_metadata: { full_name: u.full_name, class_room: u.class_room }
        });
        if (createErr) throw createErr;
        authUser = createdData.user;
        created++;
        status = 'created';
      } else {
        if (SYNC_STUDENT_PASSWORDS && u.role === 'student') {
          const targetPwd = generateInitialPassword(u.role, username);
          const { error: pwdErr } = await supabase.auth.admin.updateUserById(authUser.id, {
            password: targetPwd
          });
          if (pwdErr) throw pwdErr;
          initialPassword = username;
          status = 'password_synced_to_student_id';
        }
        linked++;
      }

      if (u.auth_id !== authUser.id) {
        const { error: updErr } = await supabase
          .from('users')
          .update({ auth_id: authUser.id })
          .eq('id', u.id);
        if (updErr) throw updErr;
      }

      const esc = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
      csvRows.push([username, email, u.full_name, u.role, u.class_room || '', initialPassword, status].map(esc).join(','));
    } catch (e) {
      failed++;
      console.error(`Failed for ${username}:`, e.message);
    }
  }

  fs.writeFileSync('student_credentials_private.csv', '\uFEFF' + csvRows.join('\n'), 'utf8');
  console.log(`\nDone! Created: ${created}, Linked existing: ${linked}, Failed: ${failed}`);
  console.log('Saved private credentials file: student_credentials_private.csv (DO NOT commit or share publicly!)');
}

run().catch((err) => {
  console.error('Migration error:', err);
  process.exit(1);
});
