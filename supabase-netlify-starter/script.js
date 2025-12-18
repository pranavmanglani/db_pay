// These are injected by Netlify at build/runtime
const SUPABASE_URL = "https://qmuzdhrfibhrhpypbhcx.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFtdXpkaHJmaWJocmhweXBiaGN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwNjIyMjMsImV4cCI6MjA4MTYzODIyM30.0kHVlfwthW-cNPcZdSUkYo0PC98pJuLX4uP5e2_j5Jk";

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  alert("Supabase env vars not set. Configure them in Netlify.");
}

const supabase = supabasejs.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

async function saveData() {
  const name = document.getElementById("name").value;
  const msg = document.getElementById("msg").value;

  if (!name || !msg) return alert("Fill all fields");

  const { error } = await supabase
    .from("messages")
    .insert([{ name, message: msg }]);

  if (error) alert(error.message);
  else loadData();
}

async function loadData() {
  const { data } = await supabase
    .from("messages")
    .select("*")
    .order("id", { ascending: false });

  const ul = document.getElementById("list");
  ul.innerHTML = "";
  data?.forEach(d => {
    const li = document.createElement("li");
    li.textContent = `${d.name}: ${d.message}`;
    ul.appendChild(li);
  });
}

loadData();
