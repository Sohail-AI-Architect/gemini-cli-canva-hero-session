
        document.addEventListener('DOMContentLoaded', () => {
            const signupBtn = document.querySelector('.auth-buttons .signup');
            const loginBtn = document.querySelector('.auth-buttons .login');
            const logoutBtn = document.querySelector('.auth-buttons .logout');
            
            const signupModal = document.getElementById('signupModal');
            const loginModal = document.getElementById('loginModal');
            
            const closeButtons = document.querySelectorAll('.close-button');
            
            const signupForm = document.getElementById('signupForm');
            const loginForm = document.getElementById('loginForm');

            const userWelcome = document.getElementById('user-welcome');
            
            // --- Modal Logic ---
            signupBtn.onclick = () => signupModal.style.display = 'block';
            loginBtn.onclick = () => loginModal.style.display = 'block';
            
            closeButtons.forEach(btn => {
                btn.onclick = () => {
                    signupModal.style.display = 'none';
                    loginModal.style.display = 'none';
                };
            });

            window.onclick = (event) => {
                if (event.target == signupModal || event.target == loginModal) {
                    signupModal.style.display = 'none';
                    loginModal.style.display = 'none';
                }
            };

            // --- Auth Logic ---
            const updateUIForLoggedInUser = (email) => {
                userWelcome.textContent = `Welcome, ${email}`;
                userWelcome.style.display = 'inline';
                signupBtn.style.display = 'none';
                loginBtn.style.display = 'none';
                logoutBtn.style.display = 'inline-block';
            };

            const updateUIForLoggedOutUser = () => {
                userWelcome.style.display = 'none';
                signupBtn.style.display = 'inline-block';
                loginBtn.style.display = 'inline-block';
                logoutBtn.style.display = 'none';
            };

            // Check login status on page load
            const loggedInUser = localStorage.getItem('loggedInUser');
            if (loggedInUser) {
                updateUIForLoggedInUser(loggedInUser);
            }

            // Signup Handler
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('signupEmail').value;
                const password = document.getElementById('signupPassword').value;
                
                // In a real app, you'd send this to a server. Here, we use localStorage.
                localStorage.setItem('user_email', email);
                localStorage.setItem('user_password', password); // Note: Storing plain text passwords is not secure.
                
                alert('Sign up successful! Please log in.');
                signupModal.style.display = 'none';
                signupForm.reset();
            });

            // Login Handler
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;

                const storedEmail = localStorage.getItem('user_email');
                const storedPassword = localStorage.getItem('user_password');

                if (email === storedEmail && password === storedPassword) {
                    alert('Login successful!');
                    localStorage.setItem('loggedInUser', email);
                    updateUIForLoggedInUser(email);
                    loginModal.style.display = 'none';
                    loginForm.reset();
                } else {
                    alert('Invalid credentials. Please try again.');
                }
            });

            // Logout Handler
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('loggedInUser');
                updateUIForLoggedOutUser();
                alert('You have been logged out.');
            });
        });
