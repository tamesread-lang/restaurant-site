// 1. التهيئة الأساسية للـ Supabase
const supabaseUrl = "https://mzqpfqjcdxzlpfkopsqh.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im16cXBmcWpjZHh6bHBma29wc3FoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0MDI1NDAsImV4cCI6MjA5Nzk3ODU0MH0.73D6NSaw99g6A2h5hwqd_cFY6T2Fr2KPFzemfm6GPBI"; 

const Supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
console.log(Supabase);


// 2. كود صفحة إنشاء الحساب (Sign Up)
const signupBtn = document.getElementById("signupBtn");

if (signupBtn) { // حماية: هذا الكود سيعمل فقط إذا كان الزر موجوداً في الصفحة الحالية
    signupBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const { data, error } = await Supabase.auth.signUp({
                email: email,
                password: password
            });
            if (error) throw error;
            
            alert("تم إنشاء الحساب بنجاح! راجع بريدك الإلكتروني لتأكيده.");
        } catch (error) {
            alert("حدث خطأ: " + error.message);
        }
    });
}


// 3. كود صفحة تسجيل الدخول (Login)
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) { // حماية: هذا الكود سيعمل فقط إذا كان الزر موجوداً في الصفحة الحالية
    loginBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const { data, error } = await Supabase.auth.signInWithPassword({
                email: email,
                password: password
            });
            if (error) throw error;

            alert("تم تسجيل الدخول بنجاح!");
            window.location.href = "dashboard.html"; // التوجيه للوحة التحكم
        } catch (error) {
            alert("خطأ في تسجيل الدخول: " + error.message);
        }
    });
}

async function checkUser(){
    const {data: { user } } = await Supabase.auth.getUser();
    if (!user) {
        window.location.href = "login.html";
    }
    else{
        console.log("User is logged", user.email);
    }
}

if (window.location.pathname.includes("dashboard.html")) {
    checkUser();
}

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", async() =>{
        await Supabase.auth.signOut();
        window.location.href = "index.html";
    })
}