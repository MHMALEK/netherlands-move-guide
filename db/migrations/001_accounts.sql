-- What someone saves in their account. `user_id` is the id from Clerk, which keeps the e-mail address and the sign-in:
-- neither is stored here.
-- `changed_at` is when the person made the change. The newest change wins, so two devices can save in any order.

create table saved_ticks (
  user_id text not null check (length(user_id) between 1 and 100),
  list_key text not null check (length(list_key) <= 60),
  step_id text not null check (length(step_id) between 1 and 80),
  -- An unticked step keeps its row, or an older tick from another device would bring it back.
  done boolean not null,
  changed_at timestamptz not null,
  primary key (user_id, list_key, step_id)
);

create table saved_tasks (
  user_id text not null check (length(user_id) between 1 and 100),
  id text not null check (length(id) between 1 and 40),
  -- Emptied when the task is removed. The row stays for the same reason as above.
  text text not null check (length(text) <= 200),
  done boolean not null,
  removed boolean not null,
  changed_at timestamptz not null,
  primary key (user_id, id)
);

create table saved_settings (
  user_id text not null check (length(user_id) between 1 and 100),
  name text not null check (name in ('arrival', 'last-list', 'stage')),
  value text not null check (length(value) <= 60),
  changed_at timestamptz not null,
  primary key (user_id, name)
);
