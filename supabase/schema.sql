create table if not exists students (
  id uuid primary key default gen_random_uuid(),
  student_code text unique not null,
  full_name text not null,
  program text not null,
  semester int not null,
  email text,
  created_at timestamptz default now()
);
create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  faculty text,
  credits int not null,
  created_at timestamptz default now()
);
create table if not exists attendance_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id),
  course_id uuid references courses(id),
  present_count int default 0,
  absent_count int default 0,
  percentage numeric(5,2) generated always as (
    case when present_count + absent_count = 0 then 0
    else round((present_count::numeric/(present_count+absent_count))*100,2) end
  ) stored,
  created_at timestamptz default now()
);
create table if not exists exams (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id),
  exam_date date not null,
  exam_time text not null,
  room text,
  status text default 'Upcoming',
  created_at timestamptz default now()
);
create table if not exists fee_transactions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id),
  transaction_code text unique not null,
  amount numeric(12,2) not null,
  purpose text,
  paid_at timestamptz,
  status text default 'Paid',
  created_at timestamptz default now()
);
create table if not exists policies (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  content text not null,
  source text,
  created_at timestamptz default now()
);
create table if not exists ai_conversations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id),
  created_at timestamptz default now()
);
create table if not exists ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references ai_conversations(id),
  role text not null,
  content text not null,
  agent text,
  confidence numeric(5,2),
  source text,
  created_at timestamptz default now()
);
