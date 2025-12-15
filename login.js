  // Modular Firebase Auth + Firestore (single consistent version)
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
  import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBy85y_QV-mroCvds2USzSgEU2Md8r_HLo",
    authDomain: "login-webpage-6ac48.firebaseapp.com",
    projectId: "login-webpage-6ac48",
    storageBucket: "login-webpage-6ac48.firebasestorage.app",
    messagingSenderId: "742431207942",
    appId: "1:742431207942:web:4f08cd3b09f26d3fd58987"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  // Signal that Firebase auth/firestore are initialized and ready
  window.__authReady = true;

  // If a user is authenticated, ensure their record exists/updated and redirect to main page
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid), {
          email: user.email || null,
          lastLogin: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.error('Error writing user doc on auth state change:', err);
      }

      // If we're on the login page, go to the main app
      if (window.location.pathname.endsWith('login.html') || window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) {
        window.location.href = 'mainpage.html';
      }
    }
  });

// Helper functions to show/hide views
function showLoginView(prefillEmail) {
  const signupView = document.getElementById('signupView');
  const loginView = document.getElementById('loginView');
  const tabLogin = document.getElementById('tabLogin');
  const tabSignup = document.getElementById('tabSignup');
  if (signupView && loginView) {
    signupView.classList.add('hidden');
    loginView.classList.remove('hidden');
  }
  if (tabLogin && tabSignup) {
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
  }
  if (prefillEmail) {
    const le = document.getElementById('loginEmail');
    if (le) le.value = prefillEmail;
  }
}

function showSignupView() {
  const signupView = document.getElementById('signupView');
  const loginView = document.getElementById('loginView');
  const tabLogin = document.getElementById('tabLogin');
  const tabSignup = document.getElementById('tabSignup');
  if (signupView && loginView) {
    signupView.classList.remove('hidden');
    loginView.classList.add('hidden');
  }
  if (tabLogin && tabSignup) {
    tabLogin.classList.remove('active');
    tabSignup.classList.add('active');
  }
}

// Attach tab click handlers if present
const tabSignupBtn = document.getElementById('tabSignup');
const tabLoginBtn = document.getElementById('tabLogin');
if (tabSignupBtn) tabSignupBtn.addEventListener('click', showSignupView);
if (tabLoginBtn) tabLoginBtn.addEventListener('click', () => showLoginView());

// Sign up handler
const signupForm = document.getElementById('signupForm');
const signupSubmitBtn = document.getElementById('submit');
if (signupForm) {
  signupForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    if (!email || !password) {
      alert('Please enter both email and password.');
      return;
    }
    if (signupSubmitBtn) signupSubmitBtn.disabled = true;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log('User created:', user);

      // create user document in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        email: user.email || null,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp()
      }, { merge: true });

      // user is signed in automatically after createUserWithEmailAndPassword
      window.location.href = 'mainpage.html';
    } catch (err) {
      console.error('Sign up error:', err.code, err.message || err);
      alert('Sign up failed: ' + (err.message || err));
    } finally {
      if (signupSubmitBtn) signupSubmitBtn.disabled = false;
    }
  });
}

// Sign in handler
const loginForm = document.getElementById('loginForm');
const loginSubmitBtn = document.getElementById('loginSubmit');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    if (!email || !password) {
      alert('Please enter both email and password.');
      return;
    }
    if (loginSubmitBtn) loginSubmitBtn.disabled = true;
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log('User signed in:', userCredential.user);
        // redirect to main page on successful sign-in
        window.location.href = 'mainpage.html';
      })
      .catch((err) => {
        console.error('Sign in error:', err.code, err.message);
        alert('Sign in failed: ' + err.message);
      })
      .finally(() => {
        if (loginSubmitBtn) loginSubmitBtn.disabled = false;
      });
  });
}