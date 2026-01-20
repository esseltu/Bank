document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 0, 128, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'var(--primary-color)';
            navbar.style.backdropFilter = 'none';
        }
    });

    // Stats Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const animateStats = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const speed = 200;
            const updateCount = () => {
                const count = +stat.innerText;
                const inc = target / speed;

                if (count < target) {
                    stat.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('stats') && !hasAnimated) {
                    animateStats();
                    hasAnimated = true;
                }
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    document.querySelectorAll('section, .hero-content, .hero-image').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Add class for animation
    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in-up {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Modal & Login Logic
    const modal = document.getElementById('loginModal');
    const loginBtns = document.querySelectorAll('.btn-login');
    const closeBtn = document.querySelector('.close-modal');
    const loginForm = document.querySelector('.login-form');

    // Open Modal
    loginBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    // Close Modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModal);

    // Close if clicked outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Handle Login Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const btn = loginForm.querySelector('button');
        const originalText = btn.innerText;
        
        // Simulate loading
        btn.innerText = 'Signing In...';
        btn.disabled = true;

        setTimeout(() => {
            // Switch to Dashboard
            const landingPage = document.getElementById('landing-page');
            const dashboard = document.getElementById('dashboard');

            if (landingPage && dashboard) {
                landingPage.style.display = 'none';
                dashboard.style.display = 'block';
                
                // Update User Name
                const username = email.split('@')[0];
                const formattedName = username.charAt(0).toUpperCase() + username.slice(1);
                const greeting = document.getElementById('userGreeting');
                if(greeting) greeting.innerText = `Welcome, ${formattedName}`;

                // Update All Cards Data and Display
                updateCardsUserName(formattedName);

            } else {
                console.error("Dashboard elements not found!");
                alert("Error loading dashboard. Please refresh the page.");
            }

            btn.innerText = originalText;
            btn.disabled = false;
            closeModal();
            loginForm.reset();
            window.scrollTo(0, 0);
        }, 1500);
    });

    // Logout Logic
    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('dashboard').style.display = 'none';
            document.getElementById('landing-page').style.display = 'block';
            window.scrollTo(0, 0);
        });
    }

    // Learn More - Smooth Scroll
    const learnMoreBtn = document.querySelector('.btn-outline');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const featuresSection = document.getElementById('features');
            if (featuresSection) {
                featuresSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // --- QUICK ACTIONS LOGIC ---

    // Generic Modal Opener
    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    // Generic Modal Closer
    const closeGenericModal = (modal) => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Close buttons for new modals
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            if (modalId) {
                const modal = document.getElementById(modalId);
                if (modal) closeGenericModal(modal);
            }
        });
    });

    // Close on click outside for new modals
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeGenericModal(e.target);
        }
    });

    // Action Buttons Event Listeners
    const actionTransfer = document.getElementById('actionTransfer');
    const actionPayBill = document.getElementById('actionPayBill');
    const actionCards = document.getElementById('actionCards');
    const actionStatements = document.getElementById('actionStatements');

    if (actionTransfer) {
        actionTransfer.addEventListener('click', () => openModal('transferModal'));
    }

    if (actionPayBill) {
        actionPayBill.addEventListener('click', () => openModal('payBillModal'));
    }

    if (actionCards) {
        actionCards.addEventListener('click', () => openModal('cardsModal'));
    }

    if (actionStatements) {
        actionStatements.addEventListener('click', () => {
            // Simple alert for statements
            const btn = actionStatements;
            const originalContent = btn.innerHTML;
            btn.innerHTML = `<div class="action-icon">⏳</div><span>Downloading...</span>`;
            setTimeout(() => {
                alert('Statement for January 2026 has been downloaded.');
                btn.innerHTML = originalContent;
            }, 1500);
        });
    }

    // Update Balance Helper
    const updateBalance = (amount) => {
        const balanceEl = document.querySelector('.balance-amount');
        let currentBalance = parseFloat(balanceEl.innerText.replace(/[^0-9.-]+/g, ""));
        let newBalance = currentBalance - parseFloat(amount);
        
        // Format Currency
        balanceEl.innerText = '$' + newBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        // Add transaction to list
        addTransaction(amount);
    };

    // Add Transaction Helper
    const addTransaction = (amount) => {
        const list = document.querySelector('.transactions-list');
        const item = document.createElement('div');
        item.className = 'transaction-item fade-in-up';
        item.innerHTML = `
            <div class="trans-icon shopping">💸</div>
            <div class="trans-details">
                <h4>Money Sent/Paid</h4>
                <span class="trans-date">Just Now</span>
            </div>
            <div class="trans-amount negative">-$${parseFloat(amount).toFixed(2)}</div>
        `;
        list.insertBefore(item, list.firstChild);
        
        // Remove last item if more than 5
        if (list.children.length > 5) {
            list.removeChild(list.lastChild);
        }
    };

    // Handle Transfer Submit
    const transferForm = document.getElementById('transferForm');
    if (transferForm) {
        transferForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const amount = document.getElementById('transferAmount').value;
            const recipient = document.getElementById('recipient').value;
            const btn = transferForm.querySelector('button');
            
            btn.innerText = 'Sending...';
            setTimeout(() => {
                updateBalance(amount);
                alert(`Successfully sent $${amount} to ${recipient}!`);
                document.getElementById('transferModal').classList.remove('active');
                document.body.style.overflow = '';
                transferForm.reset();
                btn.innerText = 'Send Money';
            }, 1500);
        });
    }

    // Handle Pay Bill Submit
    const payBillForm = document.getElementById('payBillForm');
    if (payBillForm) {
        payBillForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const amount = document.getElementById('billAmount').value;
            const biller = document.getElementById('biller').value;
            const btn = payBillForm.querySelector('button');
            
            btn.innerText = 'Paying...';
            setTimeout(() => {
                updateBalance(amount);
                alert(`Successfully paid $${amount} to ${biller}!`);
                document.getElementById('payBillModal').classList.remove('active');
                document.body.style.overflow = '';
                payBillForm.reset();
                btn.innerText = 'Pay Bill';
            }, 1500);
        });
    }

    // --- SIGN UP LOGIC ---
    
    const signupModal = document.getElementById('signupModal');
    const heroOpenAccount = document.getElementById('heroOpenAccount');
    const ctaCreateAccount = document.getElementById('ctaCreateAccount');
    const modalSignUpLink = document.getElementById('modalSignUpLink');
    const switchToLoginLink = document.querySelector('.switch-to-login');

    const openSignup = (e) => {
        if(e) e.preventDefault();
        // Close login modal if open
        document.getElementById('loginModal').classList.remove('active');
        openModal('signupModal');
    };

    if(heroOpenAccount) heroOpenAccount.addEventListener('click', openSignup);
    if(ctaCreateAccount) ctaCreateAccount.addEventListener('click', openSignup);
    if(modalSignUpLink) modalSignUpLink.addEventListener('click', openSignup);

    if(switchToLoginLink) {
        switchToLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (signupModal) closeGenericModal(signupModal);
            openModal('loginModal');
        });
    }

    // Handle Signup Submit
    const signupForm = document.getElementById('signupForm');
    if(signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const btn = signupForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'Creating Account...';
            btn.disabled = true;

            setTimeout(() => {
                // Switch to Dashboard (Auto-login)
                const landingPage = document.getElementById('landing-page');
                const dashboard = document.getElementById('dashboard');

                if (landingPage && dashboard) {
                    landingPage.style.display = 'none';
                    dashboard.style.display = 'block';
                    
                    // Update User Name
                    const firstName = name.split(' ')[0];
                    const greeting = document.getElementById('userGreeting');
                    if(greeting) greeting.innerText = `Welcome, ${firstName}`;

                    // Update All Cards Data and Display
                    updateCardsUserName(name);
                }

                btn.innerText = originalText;
                btn.disabled = false;
                if (signupModal) closeGenericModal(signupModal);
                signupForm.reset();
                window.scrollTo(0, 0);
                
                alert(`Welcome to ModernBank, ${name}! Your account has been created.`);
            }, 1500);
        });
    }

    // --- CARD INTERACTION & VIRTUAL CARDS LOGIC ---
    
    // Initial cards data
    let myCards = [
        {
            type: 'standard',
            number: '4532 1234 5678 4242',
            holder: 'JOHN DOE',
            expiry: '12/28',
            cvv: '123'
        }
    ];

    const modalCardsList = document.getElementById('modalCardsList');
    const addCardForm = document.getElementById('addCardForm');
    const showAddCardFormBtn = document.getElementById('showAddCardFormBtn');
    const cancelAddCardBtn = document.getElementById('cancelAddCardBtn');

    // Function to render cards in the modal
    const renderModalCards = () => {
        if (!modalCardsList) return;
        modalCardsList.innerHTML = ''; // Clear current list

        myCards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            // Determine class based on card type
            let cardClass = 'card-visual modal-card';
            if (card.type === 'gold') cardClass += ' gold-card';
            else if (card.type === 'platinum') cardClass += ' platinum-card';
            else if (card.type === 'black') cardClass += ' black-card';
            
            // Inline styles for spacing
            cardEl.className = cardClass;
            cardEl.style.cssText = 'margin: 0 auto 30px; transform: none; width: 100%;';
            
            cardEl.innerHTML = `
                <div class="card-pattern"></div>
                <div class="card-chip"></div>
                <div class="card-details">
                    <div class="card-number-container">
                        <div class="card-number" data-full="${card.number}" style="font-size: 1.2rem; margin-bottom: 0;">**** **** **** ${card.number.slice(-4)}</div>
                        <button class="card-toggle-btn" aria-label="Toggle card number">👁️</button>
                    </div>
                    <div class="card-bottom">
                        <div class="card-holder">
                            <span class="card-label">Card Holder</span>
                            <div class="card-name">${card.holder}</div>
                        </div>
                        <div class="card-meta-group">
                            <div class="card-expiry">
                                <span class="card-label">Expires</span>
                                <div class="card-value">${card.expiry}</div>
                            </div>
                            <div class="card-cvv">
                                <span class="card-label">CVV</span>
                                <div class="card-value">${card.cvv}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card-logo">MB</div>
                <div class="card-type-label" style="position: absolute; bottom: 25px; right: 25px; font-size: 0.7rem; text-transform: uppercase; opacity: 0.8; letter-spacing: 1px;">${card.type}</div>
            `;
            
            // Add Actions below card
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'card-actions';
            actionsDiv.style.textAlign = 'center';
            actionsDiv.style.marginBottom = '40px';
            actionsDiv.innerHTML = `
                 <button class="btn btn-sm btn-outline" onclick="alert('Card Frozen!')">Freeze Card</button>
                 <button class="btn btn-sm btn-outline" onclick="alert('Settings Opened!')">Settings</button>
            `;

            modalCardsList.appendChild(cardEl);
            modalCardsList.appendChild(actionsDiv);
        });

        // Re-attach toggle listeners for new elements
        attachCardToggleListeners();
    };

    // Helper: Generate Random Card Number
    const generateCardNumber = () => {
        const p1 = Math.floor(4000 + Math.random() * 900); // Starts with 4
        const p2 = Math.floor(1000 + Math.random() * 9000);
        const p3 = Math.floor(1000 + Math.random() * 9000);
        const p4 = Math.floor(1000 + Math.random() * 9000);
        return `${p1} ${p2} ${p3} ${p4}`;
    };

    // Helper: Generate Random CVV
    const generateCVV = () => Math.floor(100 + Math.random() * 899);

    // Toggle Listeners Logic (Reusable)
    const attachCardToggleListeners = () => {
        const cardToggleBtns = document.querySelectorAll('.card-toggle-btn');
        cardToggleBtns.forEach(btn => {
            // Remove old listener to prevent duplicates if re-attaching (simple way: clone node or just ensure logic handles it)
            // For simplicity, we'll just add new ones since we clear innerHTML
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const container = e.currentTarget.closest('.card-number-container');
                const numberEl = container.querySelector('.card-number');
                if (!numberEl) return;
                
                const fullNumber = numberEl.getAttribute('data-full');
                const isHidden = numberEl.innerText.includes('*');
                
                if (isHidden) {
                    numberEl.innerText = fullNumber;
                    e.currentTarget.innerText = '🔒';
                    e.currentTarget.setAttribute('aria-label', 'Hide card number');
                } else {
                    numberEl.innerText = '**** **** **** ' + fullNumber.slice(-4);
                    e.currentTarget.innerText = '👁️';
                    e.currentTarget.setAttribute('aria-label', 'Show card number');
                }
            });
        });
    };

    // Helper: Update User Name on All Cards (DOM + Data)
    const updateCardsUserName = (newName) => {
        // Update data
        myCards.forEach(card => card.holder = newName.toUpperCase());
        
        // Update DOM elements in Modal
        renderModalCards();
        
        // Update DOM elements in Dashboard/Hero
        const dashboardCardNames = document.querySelectorAll('.card-visual:not(.modal-card) .card-name');
        dashboardCardNames.forEach(el => el.innerText = newName.toUpperCase());
    };

    // Initialize Cards
    renderModalCards();

    // Show/Hide Add Card Form
    if (showAddCardFormBtn) {
        showAddCardFormBtn.addEventListener('click', () => {
            addCardForm.style.display = 'block';
            showAddCardFormBtn.style.display = 'none';
        });
    }

    if (cancelAddCardBtn) {
        cancelAddCardBtn.addEventListener('click', () => {
            addCardForm.style.display = 'none';
            showAddCardFormBtn.style.display = 'block';
            addCardForm.reset();
        });
    }

    // Handle Create Card
    if (addCardForm) {
        addCardForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const type = document.getElementById('cardType').value;
            
            // Get current user name or default
            let holderName = 'JOHN DOE';
            const userGreeting = document.getElementById('userGreeting');
            if (userGreeting && userGreeting.innerText.includes(',')) {
                 // Try to extract name from "Welcome, Name"
                 holderName = userGreeting.innerText.split(',')[1].trim().toUpperCase();
            }

            const newCard = {
                type: type,
                number: generateCardNumber(),
                holder: holderName,
                expiry: '12/29', // Default expiry for new cards
                cvv: generateCVV()
            };

            myCards.push(newCard);
            renderModalCards();
            
            // Reset form UI
            addCardForm.reset();
            addCardForm.style.display = 'none';
            showAddCardFormBtn.style.display = 'block';
            
            // Scroll to bottom of list
            modalCardsList.lastElementChild.scrollIntoView({ behavior: 'smooth' });
        });
    }

})