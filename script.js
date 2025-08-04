document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const setupScreen = document.getElementById('setup-screen');
    const loginScreen = document.getElementById('login-screen');
    const forgotPasswordScreen = document.getElementById('forgot-password-screen');
    const mainAppScreen = document.getElementById('main-app-screen');
    const customAlert = document.getElementById('custom-alert');
    const themePreview = document.getElementById('theme-preview');
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    
    // Hamburger Menu Elements
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const menuContent = document.getElementById('menu-content');
    const menuItems = document.querySelectorAll('.menu-item');
    const appContent = document.querySelector('.app-content');
    
    // Forms
    const initialSetupForm = document.getElementById('initial-setup-form');
    const loginForm = document.getElementById('login-form');
    const securityQuestionForm = document.getElementById('security-question-form');
    const resetPasswordForm = document.getElementById('reset-password-form');
    const changePinForm = document.getElementById('change-pin-form');
    const securityQuestionsForm = document.getElementById('security-questions-form');
    const newMessageForm = document.getElementById('new-message-form');
    const newPasswordForm = document.getElementById('new-password-form');
    const newNoteForm = document.getElementById('new-note-form');
    const newDocumentForm = document.getElementById('new-document-form');
    
    // Buttons
    const forgotPasswordBtn = document.getElementById('forgot-password-btn');
    const backToLoginBtn = document.getElementById('back-to-login-btn');
    const cancelResetBtn = document.getElementById('cancel-reset-btn');
    const lockBtn = document.getElementById('lock-btn');
    const alertOkBtn = document.getElementById('alert-ok-btn');
    const changeThemeBtn = document.getElementById('change-theme-btn');
    const changeThemeSettingsBtn = document.getElementById('change-theme-settings-btn');
    const addMessageBtn = document.getElementById('add-message-btn');
    const closeMessageForm = document.getElementById('close-message-form');
    const addPasswordBtn = document.getElementById('add-password-btn');
    const closePasswordForm = document.getElementById('close-password-form');
    const generatePasswordBtn = document.getElementById('generate-password');
    const addNoteBtn = document.getElementById('add-note-btn');
    const closeNoteForm = document.getElementById('close-note-form');
    const addDocumentBtn = document.getElementById('add-document-btn');
    const closeDocumentForm = document.getElementById('close-document-form');
    const importPasswordsBtn = document.getElementById('import-passwords-btn');
    const exportPasswordsBtn = document.getElementById('export-passwords-btn');
    const exportDataBtn = document.getElementById('export-data-btn');
    const importDataBtn = document.getElementById('import-data-btn');
    const closeImportModal = document.getElementById('close-import-modal');
    const cancelImportBtn = document.getElementById('cancel-import-btn');
    
    // Login/Verify buttons with spinners
    const loginSubmitBtn = document.getElementById('login-submit-btn');
    const loginBtnText = document.getElementById('login-btn-text');
    const loginSpinner = document.getElementById('login-spinner');
    const verifyBtn = document.getElementById('verify-btn');
    const verifyBtnText = document.getElementById('verify-btn-text');
    const verifySpinner = document.getElementById('verify-spinner');
    
    // Other elements
    const connectionStatus = document.getElementById('connection-status');
    const appConnectionStatus = document.getElementById('app-connection-status');
    const displayedQuestion = document.getElementById('displayed-question');
    const securityQuestionStep = document.getElementById('security-question-step');
    const resetPasswordStep = document.getElementById('reset-password-step');
    const messageList = document.getElementById('message-list');
    const passwordList = document.getElementById('password-list');
    const noteList = document.getElementById('note-list');
    const documentList = document.getElementById('document-list');
    const currentThemeName = document.getElementById('current-theme-name');
    const themePreviewName = document.getElementById('theme-preview-name');
    const lastActiveTime = document.getElementById('last-active-time');
    
    // Dashboard elements
    const messageCount = document.getElementById('message-count');
    const passwordCount = document.getElementById('password-count');
    const noteCount = document.getElementById('note-count');
    const documentCount = document.getElementById('document-count');
    const recentActivityList = document.getElementById('recent-activity-list');
    const securityMeterBar = document.getElementById('security-meter-bar');
    const securityScore = document.getElementById('security-score');
    
    // Password strength elements
    const passwordStrength = document.getElementById('password-strength');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');
    
    // Settings tabs
    const settingsTabs = document.querySelectorAll('.settings-tab');
    const settingsTabContents = document.querySelectorAll('.settings-tab-content');
    
    // About tabs
    const aboutTabs = document.querySelectorAll('.about-tab');
    const aboutTabContents = document.querySelectorAll('.about-tab-content');
    
    // State variables
    let isOnline = navigator.onLine;
    let inactivityTimer;
    let currentThemeIndex = 0;
    const themes = ['light', 'dark', 'neon-blue', 'neon-purple', 'neon-green', 'neon-red'];
    const themeNames = ['Light', 'Dark', 'Neon Blue', 'Neon Purple', 'Neon Green', 'Neon Red'];
    
    // Check if user has already set up the app
    const hasSetup = localStorage.getItem('vaultSetup') === 'true';
    
    // Initialize the app
    initApp();
    
    function initApp() {
        // Set up event listeners
        setupEventListeners();
        
        // Check initial connection status
        updateConnectionStatus();
        
        // Show appropriate screen based on setup status
        if (hasSetup) {
            showLoginScreen();
        } else {
            showSetupScreen();
        }
        
        // Set up inactivity timer
        setupInactivityTimer();
        
        // Set initial theme
        const savedTheme = localStorage.getItem('currentTheme');
        if (savedTheme) {
            document.body.className = savedTheme;
            const themeIndex = themes.indexOf(savedTheme.replace('theme-', ''));
            if (themeIndex !== -1) {
                currentThemeIndex = themeIndex;
                currentThemeName.textContent = themeNames[themeIndex];
            }
        }
        
        // Initialize password strength checker
        if (document.getElementById('password-value')) {
            document.getElementById('password-value').addEventListener('input', checkPasswordStrength);
        }
        
        // Update last active time
        updateLastActiveTime();
    }
    
    function setupEventListeners() {
        // Window events
        window.addEventListener('online', updateConnectionStatus);
        window.addEventListener('offline', updateConnectionStatus);
        window.addEventListener('mousemove', resetInactivityTimer);
        window.addEventListener('keydown', resetInactivityTimer);
        window.addEventListener('scroll', resetInactivityTimer);
        window.addEventListener('click', resetInactivityTimer);
        
        // Hamburger menu events
        menuToggleBtn.addEventListener('click', toggleMenu);
        closeMenuBtn.addEventListener('click', toggleMenu);
        menuOverlay.addEventListener('click', toggleMenu);
        
        // Menu item clicks
        menuItems.forEach(item => {
            item.addEventListener('click', function() {
                const section = this.getAttribute('data-section');
                showSection(section);
                toggleMenu();
            });
        });
        
        // Form submissions
        initialSetupForm.addEventListener('submit', handleInitialSetup);
        loginForm.addEventListener('submit', handleLogin);
        securityQuestionForm.addEventListener('submit', handleSecurityQuestion);
        resetPasswordForm.addEventListener('submit', handleResetPassword);
        changePinForm.addEventListener('submit', handleChangePin);
        securityQuestionsForm.addEventListener('submit', handleSecurityQuestionsUpdate);
        newMessageForm.addEventListener('submit', handleNewMessage);
        newPasswordForm.addEventListener('submit', handleNewPassword);
        newNoteForm.addEventListener('submit', handleNewNote);
        newDocumentForm.addEventListener('submit', handleNewDocument);
        
        // Button clicks
        forgotPasswordBtn.addEventListener('click', showForgotPasswordScreen);
        backToLoginBtn.addEventListener('click', showLoginScreen);
        cancelResetBtn.addEventListener('click', showLoginScreen);
        lockBtn.addEventListener('click', lockVault);
        alertOkBtn.addEventListener('click', hideCustomAlert);
        changeThemeBtn.addEventListener('click', changeTheme);
        changeThemeSettingsBtn.addEventListener('click', changeTheme);
        addMessageBtn.addEventListener('click', showNewMessageForm);
        closeMessageForm.addEventListener('click', hideNewMessageForm);
        addPasswordBtn.addEventListener('click', showNewPasswordForm);
        closePasswordForm.addEventListener('click', hideNewPasswordForm);
        generatePasswordBtn.addEventListener('click', generatePassword);
        addNoteBtn.addEventListener('click', showNewNoteForm);
        closeNoteForm.addEventListener('click', hideNewNoteForm);
        addDocumentBtn.addEventListener('click', showNewDocumentForm);
        closeDocumentForm.addEventListener('click', hideNewDocumentForm);
        importPasswordsBtn.addEventListener('click', showImportPasswordsModal);
        exportPasswordsBtn.addEventListener('click', exportPasswords);
        exportDataBtn.addEventListener('click', exportAllData);
        importDataBtn.addEventListener('click', showImportDataModal);
        closeImportModal.addEventListener('click', hideImportModal);
        cancelImportBtn.addEventListener('click', hideImportModal);
        
        // Settings tabs
        settingsTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                showSettingsTab(tabId);
            });
        });
        
        // About tabs
        aboutTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                showAboutTab(tabId);
            });
        });
        
        // Toggle password buttons
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', function() {
                const targetId = this.getAttribute('data-target');
                const input = document.getElementById(targetId);
                if (input.type === 'password') {
                    input.type = 'text';
                    this.innerHTML = '<i class="fas fa-eye-slash"></i>';
                } else {
                    input.type = 'password';
                    this.innerHTML = '<i class="fas fa-eye"></i>';
                }
            });
        });
        
        // Password strength checker
        if (document.getElementById('password-value')) {
            document.getElementById('password-value').addEventListener('input', checkPasswordStrength);
        }
        
        // Settings toggles
        if (document.getElementById('password-length-range')) {
            document.getElementById('password-length-range').addEventListener('input', function() {
                document.getElementById('password-length-value').textContent = this.value;
            });
        }
    }
    
    // Menu functions
    function toggleMenu() {
        hamburgerMenu.classList.toggle('active');
    }
    
    function showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section-content').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show selected section
        document.getElementById(`${sectionId}-section`).classList.add('active');
        
        // Update active menu item
        menuItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-section') === sectionId) {
                item.classList.add('active');
            }
        });
        
        // Load data if needed
        switch (sectionId) {
            case 'dashboard':
                updateDashboard();
                break;
            case 'messages':
                loadMessages();
                break;
            case 'passwords':
                loadPasswords();
                break;
            case 'notes':
                loadNotes();
                break;
            case 'documents':
                loadDocuments();
                break;
        }
    }
    
    function showSettingsTab(tabId) {
        // Hide all tab contents
        settingsTabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Deactivate all tabs
        settingsTabs.forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Show selected tab content
        document.getElementById(`${tabId}-tab`).classList.add('active');
        
        // Activate selected tab
        document.querySelector(`.settings-tab[data-tab="${tabId}"]`).classList.add('active');
    }
    
    function showAboutTab(tabId) {
        // Hide all tab contents
        aboutTabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Deactivate all tabs
        aboutTabs.forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Show selected tab content
        document.getElementById(`${tabId}-tab`).classList.add('active');
        
        // Activate selected tab
        document.querySelector(`.about-tab[data-tab="${tabId}"]`).classList.add('active');
    }
    
    // Screen management functions
    function showSetupScreen() {
        setupScreen.style.display = 'flex';
        loginScreen.style.display = 'none';
        forgotPasswordScreen.style.display = 'none';
        mainAppScreen.style.display = 'none';
        hamburgerMenu.style.display = 'none';
    }
    
    function showLoginScreen() {
        setupScreen.style.display = 'none';
        loginScreen.style.display = 'flex';
        forgotPasswordScreen.style.display = 'none';
        mainAppScreen.style.display = 'none';
        hamburgerMenu.style.display = 'none';
        document.getElementById('login-password').value = '';
    }
    
    function showForgotPasswordScreen() {
        setupScreen.style.display = 'none';
        loginScreen.style.display = 'none';
        forgotPasswordScreen.style.display = 'flex';
        mainAppScreen.style.display = 'none';
        hamburgerMenu.style.display = 'none';
        
        // Display the security question
        const question = localStorage.getItem('securityQuestion');
        displayedQuestion.textContent = question || 'Security Question';
        
        // Show security question step and hide reset password step
        securityQuestionStep.style.display = 'block';
        resetPasswordStep.style.display = 'none';
        
        // Clear form
        document.getElementById('security-answer-input').value = '';
    }
    
    function showMainAppScreen() {
        setupScreen.style.display = 'none';
        loginScreen.style.display = 'none';
        forgotPasswordScreen.style.display = 'none';
        mainAppScreen.style.display = 'flex';
        hamburgerMenu.style.display = 'block';
        
        // Show dashboard section by default
        showSection('dashboard');
        
        // Load saved data
        updateDashboard();
        
        // Update last active time
        updateLastActiveTime();
    }
    
    function updateLastActiveTime() {
        const now = new Date();
        const options = { hour: '2-digit', minute: '2-digit', hour12: true };
        lastActiveTime.textContent = now.toLocaleTimeString('en-US', options);
    }
    
    // Dashboard functions
    function updateDashboard() {
        const messages = JSON.parse(localStorage.getItem('messages')) || [];
        const passwords = JSON.parse(localStorage.getItem('passwords')) || [];
        const notes = JSON.parse(localStorage.getItem('notes')) || [];
        const documents = JSON.parse(localStorage.getItem('documents')) || [];
        
        // Update counts
        messageCount.textContent = messages.length;
        passwordCount.textContent = passwords.length;
        noteCount.textContent = notes.length;
        documentCount.textContent = documents.length;
        
        // Update recent activity
        updateRecentActivity();
        
        // Update security score
        updateSecurityScore();
    }
    
    function updateRecentActivity() {
        const messages = JSON.parse(localStorage.getItem('messages')) || [];
        const passwords = JSON.parse(localStorage.getItem('passwords')) || [];
        const notes = JSON.parse(localStorage.getItem('notes')) || [];
        const documents = JSON.parse(localStorage.getItem('documents')) || [];
        
        // Combine all items
        let allItems = [];
        
        messages.forEach(msg => {
            allItems.push({
                type: 'message',
                title: msg.title,
                date: msg.createdAt,
                action: 'Created'
            });
        });
        
        passwords.forEach(pwd => {
            allItems.push({
                type: 'password',
                title: pwd.service,
                date: pwd.createdAt,
                action: 'Saved'
            });
        });
        
        notes.forEach(note => {
            allItems.push({
                type: 'note',
                title: note.title,
                date: note.createdAt,
                action: 'Created'
            });
        });
        
        documents.forEach(doc => {
            allItems.push({
                type: 'document',
                title: doc.title,
                date: doc.createdAt,
                action: 'Uploaded'
            });
        });
        
        // Sort by date (newest first)
        allItems.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        // Get top 5
        const recentItems = allItems.slice(0, 5);
        
        // Update UI
        recentActivityList.innerHTML = '';
        
        if (recentItems.length === 0) {
            recentActivityList.innerHTML = '<li>No recent activity</li>';
            return;
        }
        
        recentItems.forEach(item => {
            const li = document.createElement('li');
            const icon = getIconForType(item.type);
            li.innerHTML = `${icon} ${item.action} ${item.type}: ${escapeHtml(item.title)}`;
            recentActivityList.appendChild(li);
        });
    }
    
    function getIconForType(type) {
        switch (type) {
            case 'message':
                return '<i class="fas fa-envelope"></i>';
            case 'password':
                return '<i class="fas fa-key"></i>';
            case 'note':
                return '<i class="fas fa-sticky-note"></i>';
            case 'document':
                return '<i class="fas fa-file"></i>';
            default:
                return '';
        }
    }
    
    function updateSecurityScore() {
        // Calculate security score based on various factors
        let score = 0;
        
        // Check if auto-lock is enabled
        const autoLock = localStorage.getItem('autoLockTimeout') || '15';
        if (autoLock !== '0') score += 20;
        
        // Check if biometric auth is enabled (placeholder)
        // In a real app, this would check actual biometric auth status
        const biometricAuth = localStorage.getItem('biometricAuth') === 'true';
        if (biometricAuth) score += 20;
        
        // Check password strength (sample check)
        const passwords = JSON.parse(localStorage.getItem('passwords')) || [];
        let strongPasswords = 0;
        
        passwords.forEach(pwd => {
            if (pwd.password.length >= 12 && 
                /[A-Z]/.test(pwd.password) && 
                /[0-9]/.test(pwd.password) && 
                /[^A-Za-z0-9]/.test(pwd.password)) {
                strongPasswords++;
            }
        });
        
        if (passwords.length > 0) {
            score += (strongPasswords / passwords.length) * 30;
        }
        
        // Check if security question is set
        if (localStorage.getItem('securityQuestion')) score += 10;
        
        // Check if clipboard clear is enabled
        const clipboardClear = localStorage.getItem('clipboardClear') === 'true';
        if (clipboardClear) score += 10;
        
        // Check if auto-backup is enabled
        const autoBackup = localStorage.getItem('backupFrequency') || '7';
        if (autoBackup !== '0') score += 10;
        
        // Ensure score is between 0 and 100
        score = Math.max(0, Math.min(100, Math.round(score)));
        
        // Update UI
        securityMeterBar.style.width = `${score}%`;
        securityScore.textContent = `${score}%`;
        
        // Update security tips based on score
        const securityTips = document.getElementById('security-tips');
        securityTips.innerHTML = '';
        
        if (score < 30) {
            securityTips.innerHTML = `
                <li>Your security is weak. Please improve these areas:</li>
                <li>Enable auto-lock in settings</li>
                <li>Use stronger passwords (12+ characters with mix of letters, numbers, and symbols)</li>
                <li>Set up a security question</li>
            `;
        } else if (score < 70) {
            securityTips.innerHTML = `
                <li>Your security is moderate. Consider these improvements:</li>
                <li>Enable biometric authentication if available</li>
                <li>Enable clipboard clearing</li>
                <li>Set up auto-backup</li>
            `;
        } else {
            securityTips.innerHTML = `
                <li>Your security is strong! Keep it up by:</li>
                <li>Regularly updating your passwords</li>
                <li>Reviewing your security settings periodically</li>
                <li>Keeping your app updated</li>
            `;
        }
    }
    
    // Alert functions
    function showCustomAlert(message) {
        document.getElementById('alert-message').textContent = message;
        customAlert.style.display = 'flex';
    }
    
    function hideCustomAlert() {
        customAlert.style.display = 'none';
    }
    
    function showImportModal() {
        document.getElementById('import-modal').style.display = 'flex';
    }
    
    function hideImportModal() {
        document.getElementById('import-modal').style.display = 'none';
    }
    
    function showImportPasswordsModal() {
        showImportModal();
    }
    
    function showImportDataModal() {
        showImportModal();
    }
    
    // Form handlers
    function handleInitialSetup(e) {
        e.preventDefault();
        
        const password = document.getElementById('initial-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const question = document.getElementById('security-question').value;
        const answer = document.getElementById('security-answer').value;
        
        // Validate password
        if (password.length !== 6 || !/^\d+$/.test(password)) {
            showCustomAlert('PIN must be exactly 6 digits');
            return;
        }
        
        if (password !== confirmPassword) {
            showCustomAlert('PINs do not match');
            return;
        }
        
        if (!question || !answer) {
            showCustomAlert('Please select a security question and provide an answer');
            return;
        }
        
        // Save to localStorage
        localStorage.setItem('vaultPassword', password);
        localStorage.setItem('securityQuestion', question);
        localStorage.setItem('securityAnswer', answer);
        localStorage.setItem('vaultSetup', 'true');
        localStorage.setItem('autoLockTimeout', '15');
        localStorage.setItem('fontSize', 'medium');
        localStorage.setItem('biometricAuth', 'false');
        localStorage.setItem('clipboardClear', 'false');
        localStorage.setItem('backupFrequency', '7');
        localStorage.setItem('passwordGenerator', 'true');
        localStorage.setItem('passwordLength', '12');
        localStorage.setItem('specialChars', 'true');
        
        // Initialize empty data stores if they don't exist
        if (!localStorage.getItem('messages')) {
            localStorage.setItem('messages', JSON.stringify([]));
        }
        if (!localStorage.getItem('passwords')) {
            localStorage.setItem('passwords', JSON.stringify([]));
        }
        if (!localStorage.getItem('notes')) {
            localStorage.setItem('notes', JSON.stringify([]));
        }
        if (!localStorage.getItem('documents')) {
            localStorage.setItem('documents', JSON.stringify([]));
        }
        
        showCustomAlert('Vault created successfully!');
        setTimeout(() => {
            hideCustomAlert();
            showLoginScreen();
        }, 1500);
    }
    
    function handleLogin(e) {
        e.preventDefault();
        
        if (!isOnline) {
            showCustomAlert('You must be online to unlock the vault');
            return;
        }
        
        const enteredPassword = document.getElementById('login-password').value;
        const savedPassword = localStorage.getItem('vaultPassword');
        
        // Show loading state
        loginBtnText.style.display = 'none';
        loginSpinner.style.display = 'inline-flex';
        loginSubmitBtn.disabled = true;
        
        // Simulate async operation
        setTimeout(() => {
            if (enteredPassword === savedPassword) {
                showCustomAlert('Vault unlocked!');
                setTimeout(() => {
                    hideCustomAlert();
                    showMainAppScreen();
                    
                    // Reset login button
                    loginBtnText.style.display = 'inline';
                    loginSpinner.style.display = 'none';
                    loginSubmitBtn.disabled = false;
                }, 1000);
            } else {
                showCustomAlert('Incorrect PIN');
                
                // Reset login button
                loginBtnText.style.display = 'inline';
                loginSpinner.style.display = 'none';
                loginSubmitBtn.disabled = false;
            }
        }, 1500);
    }
    
    function handleSecurityQuestion(e) {
        e.preventDefault();
        
        const enteredAnswer = document.getElementById('security-answer-input').value;
        const savedAnswer = localStorage.getItem('securityAnswer');
        
        // Show loading state
        verifyBtnText.style.display = 'none';
        verifySpinner.style.display = 'inline-flex';
        verifyBtn.disabled = true;
        
        // Simulate async operation
        setTimeout(() => {
            if (enteredAnswer.toLowerCase() === savedAnswer.toLowerCase()) {
                securityQuestionStep.style.display = 'none';
                resetPasswordStep.style.display = 'block';
                
                // Reset verify button
                verifyBtnText.style.display = 'inline';
                verifySpinner.style.display = 'none';
                verifyBtn.disabled = false;
            } else {
                showCustomAlert('Incorrect answer to security question');
                
                // Reset verify button
                verifyBtnText.style.display = 'inline';
                verifySpinner.style.display = 'none';
                verifyBtn.disabled = false;
            }
        }, 1500);
    }
    
    function handleResetPassword(e) {
        e.preventDefault();
        
        const newPassword = document.getElementById('new-password').value;
        const confirmNewPassword = document.getElementById('confirm-new-password').value;
        
        if (newPassword.length !== 6 || !/^\d+$/.test(newPassword)) {
            showCustomAlert('PIN must be exactly 6 digits');
            return;
        }
        
        if (newPassword !== confirmNewPassword) {
            showCustomAlert('PINs do not match');
            return;
        }
        
        // Update password
        localStorage.setItem('vaultPassword', newPassword);
        
        showCustomAlert('PIN reset successfully!');
        setTimeout(() => {
            hideCustomAlert();
            showLoginScreen();
        }, 1500);
    }
    
    function handleChangePin(e) {
        e.preventDefault();
        
        const currentPin = document.getElementById('current-pin').value;
        const newPin = document.getElementById('new-pin-settings').value;
        const confirmNewPin = document.getElementById('confirm-new-pin').value;
        const savedPin = localStorage.getItem('vaultPassword');
        
        if (currentPin !== savedPin) {
            showCustomAlert('Current PIN is incorrect');
            return;
        }
        
        if (newPin.length !== 6 || !/^\d+$/.test(newPin)) {
            showCustomAlert('New PIN must be exactly 6 digits');
            return;
        }
        
        if (newPin !== confirmNewPin) {
            showCustomAlert('PINs do not match');
            return;
        }
        
        // Update password
        localStorage.setItem('vaultPassword', newPin);
        
        showCustomAlert('PIN changed successfully!');
        setTimeout(() => {
            hideCustomAlert();
        }, 1500);
    }
    
    function handleSecurityQuestionsUpdate(e) {
        e.preventDefault();
        
        const question = document.getElementById('settings-security-question').value;
        const answer = document.getElementById('settings-security-answer').value;
        
        if (!question || !answer) {
            showCustomAlert('Please select a question and provide an answer');
            return;
        }
        
        localStorage.setItem('securityQuestion', question);
        localStorage.setItem('securityAnswer', answer);
        
        showCustomAlert('Security question updated!');
        setTimeout(() => {
            hideCustomAlert();
        }, 1500);
    }
    
    // Data management functions
    function handleNewMessage(e) {
        e.preventDefault();
        
        const title = document.getElementById('message-title').value;
        const content = document.getElementById('message-content').value;
        
        if (!title || !content) {
            showCustomAlert('Please fill in all fields');
            return;
        }
        
        const messages = JSON.parse(localStorage.getItem('messages'));
        const newMessage = {
            id: Date.now(),
            title,
            content,
            createdAt: new Date().toISOString()
        };
        
        messages.push(newMessage);
        localStorage.setItem('messages', JSON.stringify(messages));
        
        // Refresh message list
        loadMessages();
        updateDashboard();
        
        // Reset form
        newMessageForm.reset();
        hideNewMessageForm();
        
        showCustomAlert('Message saved securely!');
        setTimeout(() => {
            hideCustomAlert();
        }, 1500);
    }
    
    function handleNewPassword(e) {
        e.preventDefault();
        
        const service = document.getElementById('password-service').value;
        const username = document.getElementById('password-username').value;
        const password = document.getElementById('password-value').value;
        
        if (!service || !username || !password) {
            showCustomAlert('Please fill in all required fields');
            return;
        }
        
        const passwords = JSON.parse(localStorage.getItem('passwords'));
        const notes = document.getElementById('password-notes').value;
        const tags = document.getElementById('password-tags').value.split(',').map(tag => tag.trim()).filter(tag => tag);
        
        const newPassword = {
            id: Date.now(),
            service,
            username,
            password,
            notes,
            tags,
            createdAt: new Date().toISOString()
        };
        
        passwords.push(newPassword);
        localStorage.setItem('passwords', JSON.stringify(passwords));
        
        // Refresh password list
        loadPasswords();
        updateDashboard();
        
        // Reset form
        newPasswordForm.reset();
        hideNewPasswordForm();
        
        showCustomAlert('Password saved securely!');
        setTimeout(() => {
            hideCustomAlert();
        }, 1500);
    }
    
    function handleNewNote(e) {
        e.preventDefault();
        
        const title = document.getElementById('note-title').value;
        const content = document.getElementById('note-content').value;
        
        if (!title || !content) {
            showCustomAlert('Please fill in all fields');
            return;
        }
        
        const notes = JSON.parse(localStorage.getItem('notes'));
        const newNote = {
            id: Date.now(),
            title,
            content,
            createdAt: new Date().toISOString()
        };
        
        notes.push(newNote);
        localStorage.setItem('notes', JSON.stringify(notes));
        
        // Refresh note list
        loadNotes();
        updateDashboard();
        
        // Reset form
        newNoteForm.reset();
        hideNewNoteForm();
        
        showCustomAlert('Note saved securely!');
        setTimeout(() => {
            hideCustomAlert();
        }, 1500);
    }
    
    function handleNewDocument(e) {
        e.preventDefault();
        
        const title = document.getElementById('document-title').value;
        const fileInput = document.getElementById('document-file');
        const notes = document.getElementById('document-notes').value;
        
        if (!title || !fileInput.files.length) {
            showCustomAlert('Please fill in all required fields');
            return;
        }
        
        const file = fileInput.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const documents = JSON.parse(localStorage.getItem('documents'));
            const newDocument = {
                id: Date.now(),
                title,
                fileName: file.name,
                fileType: file.type,
                fileSize: file.size,
                content: e.target.result.split(',')[1], // Store base64 encoded content
                notes,
                createdAt: new Date().toISOString()
            };
            
            documents.push(newDocument);
            localStorage.setItem('documents', JSON.stringify(documents));
            
            // Refresh document list
            loadDocuments();
            updateDashboard();
            
            // Reset form
            newDocumentForm.reset();
            hideNewDocumentForm();
            
            showCustomAlert('Document saved securely!');
            setTimeout(() => {
                hideCustomAlert();
            }, 1500);
        };
        
        reader.readAsDataURL(file);
    }
    
    function loadMessages() {
        const messages = JSON.parse(localStorage.getItem('messages')) || [];
        messageList.innerHTML = '';
        
        if (messages.length === 0) {
            messageList.innerHTML = '<p class="empty-state">No secure messages yet. Add your first message!</p>';
            return;
        }
        
        messages.forEach(message => {
            const messageElement = document.createElement('div');
            messageElement.className = 'item-card message-item';
            messageElement.innerHTML = `
                <div class="item-actions">
                    <button class="delete-btn" data-id="${message.id}" data-type="message">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <h3>${escapeHtml(message.title)}</h3>
                <p>${escapeHtml(message.content)}</p>
                <div class="meta">Created: ${new Date(message.createdAt).toLocaleString()}</div>
            `;
            messageList.appendChild(messageElement);
        });
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.message-item .delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                deleteItem(id, 'message');
            });
        });
    }
    
    function loadPasswords() {
        const passwords = JSON.parse(localStorage.getItem('passwords')) || [];
        passwordList.innerHTML = '';
        
        if (passwords.length === 0) {
            passwordList.innerHTML = '<p class="empty-state">No passwords saved yet. Add your first password!</p>';
            return;
        }
        
        passwords.forEach(password => {
            const passwordElement = document.createElement('div');
            passwordElement.className = 'item-card password-item';
            passwordElement.innerHTML = `
                <div class="item-actions">
                    <button class="delete-btn" data-id="${password.id}" data-type="password">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <h3>${escapeHtml(password.service)}</h3>
                <div class="username">${escapeHtml(password.username)}</div>
                <div class="password">••••••••••</div>
                <button class="show-password-btn" data-password="${escapeHtml(password.password)}">Show Password</button>
                ${password.notes ? `<p>${escapeHtml(password.notes)}</p>` : ''}
                ${password.tags && password.tags.length ? `<div class="tags">${password.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}</div>` : ''}
                <div class="meta">Created: ${new Date(password.createdAt).toLocaleString()}</div>
            `;
            passwordList.appendChild(passwordElement);
        });
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.password-item .delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                deleteItem(id, 'password');
            });
        });
        
        // Add event listeners to show password buttons
        document.querySelectorAll('.show-password-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const password = this.getAttribute('data-password');
                if (this.textContent === 'Show Password') {
                    this.previousElementSibling.textContent = password;
                    this.textContent = 'Hide Password';
                    
                    // Clear clipboard after 30 seconds if enabled
                    if (localStorage.getItem('clipboardClear') === 'true') {
                        setTimeout(() => {
                            navigator.clipboard.writeText('');
                        }, 30000);
                    }
                } else {
                    this.previousElementSibling.textContent = '••••••••••';
                    this.textContent = 'Show Password';
                }
            });
        });
    }
    
    function loadNotes() {
        const notes = JSON.parse(localStorage.getItem('notes')) || [];
        noteList.innerHTML = '';
        
        if (notes.length === 0) {
            noteList.innerHTML = '<p class="empty-state">No secure notes yet. Add your first note!</p>';
            return;
        }
        
        notes.forEach(note => {
            const noteElement = document.createElement('div');
            noteElement.className = 'item-card note-item';
            noteElement.innerHTML = `
                <div class="item-actions">
                    <button class="delete-btn" data-id="${note.id}" data-type="note">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <h3>${escapeHtml(note.title)}</h3>
                <p>${escapeHtml(note.content)}</p>
                <div class="meta">Created: ${new Date(note.createdAt).toLocaleString()}</div>
            `;
            noteList.appendChild(noteElement);
        });
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.note-item .delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                deleteItem(id, 'note');
            });
        });
    }
    
    function loadDocuments() {
        const documents = JSON.parse(localStorage.getItem('documents')) || [];
        documentList.innerHTML = '';
        
        if (documents.length === 0) {
            documentList.innerHTML = '<p class="empty-state">No documents saved yet. Add your first document!</p>';
            return;
        }
        
        documents.forEach(doc => {
            const docElement = document.createElement('div');
            docElement.className = 'item-card document-item';
            docElement.innerHTML = `
                <div class="item-actions">
                    <button class="delete-btn" data-id="${doc.id}" data-type="document">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <h3>${escapeHtml(doc.title)}</h3>
                <p>${escapeHtml(doc.fileName)} (${formatFileSize(doc.fileSize)})</p>
                ${doc.notes ? `<p>${escapeHtml(doc.notes)}</p>` : ''}
                <div class="meta">Created: ${new Date(doc.createdAt).toLocaleString()}</div>
                <button class="download-btn" data-id="${doc.id}">Download</button>
            `;
            documentList.appendChild(docElement);
        });
        
        // Add event listeners to delete buttons
        document.querySelectorAll('.document-item .delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                deleteItem(id, 'document');
            });
        });
        
        // Add event listeners to download buttons
        document.querySelectorAll('.download-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                const documents = JSON.parse(localStorage.getItem('documents'));
                const doc = documents.find(d => d.id === id);
                
                if (doc) {
                    const link = document.createElement('a');
                    link.href = `data:${doc.fileType};base64,${doc.content}`;
                    link.download = doc.fileName;
                    link.click();
                }
            });
        });
    }
    
    function deleteItem(id, type) {
        const items = JSON.parse(localStorage.getItem(type + 's'));
        const updatedItems = items.filter(item => item.id !== id);
        localStorage.setItem(type + 's', JSON.stringify(updatedItems));
        
        // Reload the appropriate list
        switch (type) {
            case 'message':
                loadMessages();
                break;
            case 'password':
                loadPasswords();
                break;
            case 'note':
                loadNotes();
                break;
            case 'document':
                loadDocuments();
                break;
        }
        
        // Update dashboard
        updateDashboard();
        
        showCustomAlert(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted`);
        setTimeout(() => {
            hideCustomAlert();
        }, 1500);
    }
    
    // Form visibility functions
    function showNewMessageForm() {
        document.getElementById('new-message-card').style.display = 'block';
        newMessageForm.reset();
    }
    
    function hideNewMessageForm() {
        document.getElementById('new-message-card').style.display = 'none';
    }
    
    function showNewPasswordForm() {
        document.getElementById('new-password-card').style.display = 'block';
        newPasswordForm.reset();
        strengthBar.style.width = '0%';
        strengthText.textContent = 'Weak';
    }
    
    function hideNewPasswordForm() {
        document.getElementById('new-password-card').style.display = 'none';
    }
    
    function showNewNoteForm() {
        document.getElementById('new-note-card').style.display = 'block';
        newNoteForm.reset();
    }
    
    function hideNewNoteForm() {
        document.getElementById('new-note-card').style.display = 'none';
    }
    
    function showNewDocumentForm() {
        document.getElementById('new-document-card').style.display = 'block';
        newDocumentForm.reset();
    }
    
    function hideNewDocumentForm() {
        document.getElementById('new-document-card').style.display = 'none';
    }
    
    // Password strength checker
    function checkPasswordStrength() {
        const password = document.getElementById('password-value').value;
        let strength = 0;
        
        // Length check
        if (password.length >= 8) strength += 1;
        if (password.length >= 12) strength += 1;
        if (password.length >= 16) strength += 1;
        
        // Character variety checks
        if (/[A-Z]/.test(password)) strength += 1;
        if (/[0-9]/.test(password)) strength += 1;
        if (/[^A-Za-z0-9]/.test(password)) strength += 1;
        
        // Update UI
        let width = 0;
        let color = '#ff3d3d';
        let text = 'Weak';
        
        if (strength <= 2) {
            width = 25;
            text = 'Weak';
        } else if (strength <= 4) {
            width = 50;
            color = '#ffcc00';
            text = 'Moderate';
        } else if (strength <= 5) {
            width = 75;
            color = '#4caf50';
            text = 'Strong';
        } else {
            width = 100;
            color = '#4caf50';
            text = 'Very Strong';
        }
        
        strengthBar.style.width = `${width}%`;
        strengthBar.style.backgroundColor = color;
        strengthText.textContent = text;
        strengthText.style.color = color;
    }
    
    // Theme management
    function changeTheme() {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        const theme = themes[currentThemeIndex];
        const themeName = themeNames[currentThemeIndex];
        
        // Update theme class on body
        document.body.className = '';
        document.body.classList.add(`theme-${theme}`);
        
        // Save theme preference
        localStorage.setItem('currentTheme', `theme-${theme}`);
        
        // Update theme name display
        currentThemeName.textContent = themeName;
        
        // Show theme preview
        themePreviewName.textContent = themeName;
        themePreview.style.display = 'block';
        
        // Hide preview after delay
        setTimeout(() => {
            themePreview.style.display = 'none';
        }, 2000);
    }
    
    // Connection status
    function updateConnectionStatus() {
        isOnline = navigator.onLine;
        
        if (isOnline) {
            connectionStatus.innerHTML = '<i class="fas fa-wifi"></i><span>Online</span>';
            connectionStatus.className = 'connection-status';
            appConnectionStatus.innerHTML = '<i class="fas fa-wifi"></i><span>Online</span>';
            appConnectionStatus.className = 'connection-status';
        } else {
            connectionStatus.innerHTML = '<i class="fas fa-wifi-slash"></i><span>Offline</span>';
            connectionStatus.className = 'connection-status offline';
            appConnectionStatus.innerHTML = '<i class="fas fa-wifi-slash"></i><span>Offline</span>';
            appConnectionStatus.className = 'connection-status offline';
        }
    }
    
    // Inactivity timer
    function setupInactivityTimer() {
        const timeoutMinutes = parseInt(localStorage.getItem('autoLockTimeout')) || 15;
        if (timeoutMinutes === 0) return; // Never lock
        
        const timeoutMs = timeoutMinutes * 60 * 1000;
        resetInactivityTimer();
        
        // Set up timer
        inactivityTimer = setTimeout(lockVault, timeoutMs);
    }
    
    function resetInactivityTimer() {
        if (inactivityTimer) {
            clearTimeout(inactivityTimer);
            setupInactivityTimer();
        }
    }
    
    function lockVault() {
        if (mainAppScreen.style.display === 'flex') {
            showCustomAlert('Vault locked due to inactivity');
            setTimeout(() => {
                hideCustomAlert();
                showLoginScreen();
            }, 1000);
        }
    }
    
    // Password generation
    function generatePassword() {
        const length = parseInt(localStorage.getItem('passwordLength')) || 12;
        const useSpecialChars = localStorage.getItem('specialChars') !== 'false';
        
        let charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        if (useSpecialChars) {
            charset += "!@#$%^&*()_+";
        }
        
        let password = "";
        
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            password += charset[randomIndex];
        }
        
        document.getElementById('password-value').value = password;
        checkPasswordStrength();
    }
    
    // Import/Export functions
    function exportPasswords() {
        const passwords = JSON.parse(localStorage.getItem('passwords')) || [];
        if (passwords.length === 0) {
            showCustomAlert('No passwords to export');
            return;
        }
        
        const dataStr = JSON.stringify(passwords, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        
        const exportName = 'SecureVault_Passwords_' + new Date().toISOString().slice(0, 10) + '.json';
        
        const link = document.createElement('a');
        link.setAttribute('href', dataUri);
        link.setAttribute('download', exportName);
        link.click();
    }
    
    function exportAllData() {
        const data = {
            messages: JSON.parse(localStorage.getItem('messages')) || [],
            passwords: JSON.parse(localStorage.getItem('passwords')) || [],
            notes: JSON.parse(localStorage.getItem('notes')) || [],
            documents: JSON.parse(localStorage.getItem('documents')) || [],
            settings: {
                securityQuestion: localStorage.getItem('securityQuestion'),
                autoLockTimeout: localStorage.getItem('autoLockTimeout'),
                biometricAuth: localStorage.getItem('biometricAuth'),
                clipboardClear: localStorage.getItem('clipboardClear'),
                backupFrequency: localStorage.getItem('backupFrequency'),
                currentTheme: localStorage.getItem('currentTheme')
            }
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        
        const exportName = 'SecureVault_FullExport_' + new Date().toISOString().slice(0, 10) + '.json';
        
        const link = document.createElement('a');
        link.setAttribute('href', dataUri);
        link.setAttribute('download', exportName);
        link.click();
    }
    
    // Utility functions
    function escapeHtml(unsafe) {
        if (!unsafe) return '';
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    // Set last updated date in About section
    document.getElementById('last-updated').textContent = new Date().toLocaleDateString();
});