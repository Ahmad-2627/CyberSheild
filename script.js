/* =========================================================
   CYBERSHIELD
   Organized JavaScript
   HTML + CSS + Vanilla JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =====================================================
       1. THREAT GUIDE — ARTICLES DATABASE
       ===================================================== */

  const articlesData = [
    // Phishing & Social Engineering (1–10)

    {
      title: "Spotting Phishing Email Headers",
      category: "phishing",
      desc: "How to inspect sender addresses, domain mismatches, and spoofed email headers before clicking any link.",
      fullDetail:
        "Phishing emails often spoof legitimate organizations by disguising the display name. However, if you inspect the raw internet header or the actual sender email address (e.g., support@paypa1-secure.com instead of paypal.com), you will spot the discrepancy. Always check domain spellings, look for mismatched return-path headers, and never trust urgent demands for immediate financial action.",
    },
    {
      title: "Spear Phishing vs Generic Phishing",
      category: "phishing",
      desc: "Understanding highly targeted attacks tailored to personal information vs mass spam emails.",
      fullDetail:
        "While generic phishing sends thousands of identical scam emails to random addresses, spear phishing is highly customized. Attackers research targets on LinkedIn, Facebook, or university directories to craft convincing messages mentioning your actual coworkers, professors, or recent projects, making them extremely dangerous.",
    },
    {
      title: "Smishing: SMS Scams Explained",
      category: "phishing",
      desc: "How text message scams trick users into revealing bank details via fake delivery updates.",
      fullDetail:
        "Smishing (SMS phishing) relies on mobile urgency. You receive a text saying 'Your parcel is held at customs. Pay $2.99 here: bit.ly/fake'. Once clicked, it leads to a cloned credit card harvesting portal. Always verify delivery statuses directly inside official courier mobile apps.",
    },
    {
      title: "Vishing: Voice Call Fraud",
      category: "phishing",
      desc: "Recognizing fake tech support and government impersonation calls asking for immediate payments.",
      fullDetail:
        "Voice phishing involves scammers calling victims while spoofing official caller IDs (like police stations or utility companies). They use intimidation and threats of legal action or account suspension to force victims into transferring money or installing remote desktop software like AnyDesk.",
    },
    {
      title: "Baiting Attacks & Free Downloads",
      category: "phishing",
      desc: "The dangers of downloading 'free' cracked software, games, or pirated media online.",
      fullDetail:
        "Baiting promises something enticing—like free premium software cracks, game keys, or movie downloads. Instead of the promised file, the download installs silent keyloggers, trojans, or cryptominers that compromise your entire system.",
    },
    {
      title: "Pretexting Social Engineering",
      category: "phishing",
      desc: "How attackers build elaborate fake scenarios to gain your trust and secret company data.",
      fullDetail:
        "Pretexting is an invented scenario where an attacker pretends to be an IT helpdesk technician, auditor, or HR manager. By establishing a fabricated sense of authority, they convince victims to hand over confidential passwords or access tokens.",
    },
    {
      title: "Quishing: QR Code Scams",
      category: "phishing",
      desc: "Why scanning public QR codes can redirect your phone browser to credential-stealing phishing sites.",
      fullDetail:
        "Scammers place malicious QR stickers over genuine parking meters, restaurant menus, or public posters. When scanned with a smartphone camera, the URL redirects the user to a fake login page designed to steal banking credentials.",
    },
    {
      title: "CEO Fraud & Business Email Scams",
      category: "phishing",
      desc: "How imposters impersonate company executives to trick employees into fake wire transfers.",
      fullDetail:
        "Also known as Business Email Compromise (BEC), attackers compromise executive email accounts or spoof them to order urgent, confidential wire transfers or gift card purchases from finance department employees.",
    },
    {
      title: "Fake Urgent Security Alerts",
      category: "phishing",
      desc: "Recognizing fake pop-ups claiming your device is infected to sell scam cleanup subscriptions.",
      fullDetail:
        "These browser full-screen locks simulate Blue Screens of Death or severe virus warnings, displaying a toll-free number. Scammers manipulate victims into paying high fees for unnecessary remote 'technical support'.",
    },
    {
      title: "Credential Harvesting Portals",
      category: "phishing",
      desc: "How fake login portals match real sites pixel-for-pixel to steal username/password inputs.",
      fullDetail:
        "Phishing kits automatically mirror legitimate login pages (Google, Microsoft, University Portals) down to every stylesheet and image. Any credentials typed into these inputs are instantly captured by the attacker's server.",
    },

    // Passwords & Authentication (11–20)

    {
      title: "Passphrase vs Complex Password",
      category: "auth",
      desc: "Why combining 4 random words creates stronger entropy than short complex codes.",
      fullDetail:
        "Traditional complex passwords like 'P@ss#2023' are hard for humans to remember and easy for computers to guess via dictionary attacks. A 4-word random passphrase like 'correct-horse-battery-staple' is easy to memorize yet takes centuries to crack due to massive length entropy.",
    },
    {
      title: "Password Manager Mechanics",
      category: "auth",
      desc: "How end-to-end encrypted vaults generate, store, and auto-fill unique passwords safely.",
      fullDetail:
        "Password managers store all your logins inside a master vault protected by zero-knowledge encryption. They generate randomized 20-character passwords for every site you visit, ensuring a breach on one website never compromises your other accounts.",
    },
    {
      title: "Multi-Factor Authentication (MFA)",
      category: "auth",
      desc: "Why adding a second step (TOTP authenticator app) stops 99% of automated password breaches.",
      fullDetail:
        "MFA combines something you know (password) with something you have (phone authenticator app). Even if a hacker steals your password in a data breach, they cannot log in without the rotating 6-digit code generated locally on your device.",
    },
    {
      title: "SIM Swapping Vulnerabilities",
      category: "auth",
      desc: "Why SMS-based 2FA is vulnerable to phone number hijacking and why app authenticators are better.",
      fullDetail:
        "In a SIM swap attack, scammers trick mobile carrier support agents into transferring your phone number to their SIM card. Once active, they intercept your SMS 2FA codes and reset your bank or social media passwords.",
    },
    {
      title: "Biometric Security Standards",
      category: "auth",
      desc: "Understanding fingerprint and facial recognition encryption on modern mobile hardware.",
      fullDetail:
        "Biometric data (FaceID, fingerprint) is processed locally inside a secure hardware enclave on your device. Raw biometric images are never sent to cloud servers, protecting your identity even if app databases are breached.",
    },
    {
      title: "Dictionary Attacks Explained",
      category: "auth",
      desc: "How automated hacker bots test millions of common words and combinations in seconds.",
      fullDetail:
        "Hacker software uses precompiled lists containing millions of commonly used passwords, dictionary words, and keyboard patterns (like 'qwerty' or '123456') to rapidly guess weak user accounts.",
    },
    {
      title: "Brute Force Protection Strategies",
      category: "auth",
      desc: "How rate-limiting and account lockout mechanisms protect login portals from automated guesses.",
      fullDetail:
        "Web applications implement rate limiting—temporarily locking an account or IP address after 3 to 5 failed login attempts—to prevent automated bots from running thousands of password guesses per minute.",
    },
    {
      title: "OAuth & 'Sign in with Google'",
      category: "auth",
      desc: "How secure token-based single sign-on reduces password fatigue without giving away passwords.",
      fullDetail:
        "OAuth allows you to authenticate securely through trusted identity providers like Google or Apple without sharing your primary account password with third-party web applications.",
    },
    {
      title: "Session Hijacking & Cookie Theft",
      category: "auth",
      desc: "How malware steals active browser session cookies to bypass login credentials entirely.",
      fullDetail:
        "Once you log into a website, a session cookie keeps you logged in. Infostealer malware can copy these active cookies directly from your browser storage, allowing attackers to access your accounts without knowing your password or 2FA.",
    },
    {
      title: "Default Password Risks in Routers",
      category: "auth",
      desc: "Why leaving factory default admin credentials on home routers opens networks to intrusion.",
      fullDetail:
        "Every Wi-Fi router comes with default credentials like username 'admin' and password 'password'. If left unchanged, malicious websites can execute scripts that alter your router's DNS settings and intercept your traffic.",
    },

    // Network & Wi-Fi Safety (21–30)

    {
      title: "Public Wi-Fi Eavesdropping",
      category: "network",
      desc: "How attackers use packet sniffers to view plain text data sent over open public networks.",
      fullDetail:
        "Open public Wi-Fi networks in cafes or airports lack encryption. Anyone connected to the same network can use packet analysis tools like Wireshark to inspect unencrypted HTTP web traffic and view transmitted data.",
    },
    {
      title: "Man-In-The-Middle (MITM) Attacks",
      category: "network",
      desc: "Understanding how bad actors position themselves between your phone and the internet router.",
      fullDetail:
        "In a MITM attack, the attacker secretly relays and possibly alters the communication between two parties who believe they are directly communicating with each other, intercepting sensitive session tokens.",
    },
    {
      title: "Rogue Access Points (Evil Twin)",
      category: "network",
      desc: "How hackers setup fake Wi-Fi hotspots named 'Airport_Free_WiFi' to steal user traffic.",
      fullDetail:
        "Attackers broadcast a strong Wi-Fi signal with a familiar name. When unsuspecting users connect, the rogue hotspot logs all web requests and presents fake login portals to harvest credentials.",
    },
    {
      title: "VPN Encryption Fundamentals",
      category: "network",
      desc: "How Virtual Private Networks create secure, encrypted tunnels for your internet data.",
      fullDetail:
        "A VPN routes your internet traffic through an encrypted tunnel to a private remote server, hiding your IP address and making your data unreadable to local Wi-Fi snoopers and Internet Service Providers.",
    },
    {
      title: "HTTPS & TLS Security Certificates",
      category: "network",
      desc: "What the green padlock icon means and why plain HTTP websites expose your inputs.",
      fullDetail:
        "HTTPS uses TLS (Transport Layer Security) protocols to encrypt all data exchanged between your browser and the web server, preventing eavesdroppers from reading passwords or credit card numbers.",
    },
    {
      title: "DNS Spoofing & Cache Poisoning",
      category: "network",
      desc: "How hackers corrupt domain resolution to silently redirect you from real sites to fake ones.",
      fullDetail:
        "DNS spoofing injects corrupted DNS data into a resolver's cache, causing the domain name server to return an incorrect IP address and silently redirect users to malicious server replicas.",
    },
    {
      title: "Firewall Configuration Basics",
      category: "network",
      desc: "How network firewalls act as digital security guards filtering unwanted incoming connections.",
      fullDetail:
        "Firewalls monitor incoming and outgoing network traffic based on predetermined security rules, blocking unauthorized remote access attempts while permitting legitimate communications.",
    },
    {
      title: "MAC Address Filtering Myths",
      category: "network",
      desc: "Why filtering physical hardware addresses is not a substitute for proper Wi-Fi encryption.",
      fullDetail:
        "Every network interface has a unique MAC address. While administrators can allow specific addresses, MAC spoofing makes it trivial for attackers to impersonate authorized devices.",
    },
    {
      title: "WPA3 Wi-Fi Encryption Standard",
      category: "network",
      desc: "The advantages of modern WPA3 security over older, vulnerable WPA1 and WPA2 protocols.",
      fullDetail:
        "WPA3 provides robust individual data encryption on public networks and robust protection against offline dictionary attacks even when users choose weak Wi-Fi passwords.",
    },
    {
      title: "Home Router Security Hardening",
      category: "network",
      desc: "Step-by-step guide to disabling remote management and updating home router firmware.",
      fullDetail:
        "Securing your home router requires changing the admin password, disabling remote WAN management, updating firmware regularly, and isolating IoT smart devices on a separate guest network.",
    },

    // Malware & Threats (31–40)

    {
      title: "Ransomware Encryptors",
      category: "malware",
      desc: "How destructive ransomware encrypts your personal files and demands cryptocurrency payments.",
      fullDetail:
        "Ransomware infiltrates systems via malicious email attachments or exploited vulnerabilities, locking personal documents, photos, and databases with unbreakable encryption until a cryptocurrency ransom is paid.",
    },
    {
      title: "Trojan Horses in Free Software",
      category: "malware",
      desc: "How malicious payloads hide inside innocent-looking software installers and file downloads.",
      fullDetail:
        "A Trojan appears to be legitimate useful software but contains concealed malicious code that executes background backdoor operations once installed on your machine.",
    },
    {
      title: "Keyloggers & Input Theft",
      category: "malware",
      desc: "How stealth background software records every single key stroke you type on your keyboard.",
      fullDetail:
        "Keyloggers silently record keystrokes, capturing usernames, passwords, and private chat messages before transmitting the recorded logs back to the attacker.",
    },
    {
      title: "Spyware & Webcam Hijacking",
      category: "malware",
      desc: "Understanding how unauthorized software monitors browsing behavior, microphone, and cameras.",
      fullDetail:
        "Spyware secretly monitors user activity, tracks keystrokes, records audio via microphones, and captures webcam video feeds without the user's knowledge or consent.",
    },
    {
      title: "Cryptojacking Background Bots",
      category: "malware",
      desc: "How hidden malware uses your computer processor resources to secretly mine cryptocurrency.",
      fullDetail:
        "Cryptojacking scripts run silently in browser tabs or infected background processes, consuming heavy CPU/GPU resources to mine monero or bitcoin for cybercriminals.",
    },
    {
      title: "Rootkits & System Takeover",
      category: "malware",
      desc: "Deep-level malware that hides below the operating system to prevent detection by antivirus.",
      fullDetail:
        "Rootkits operate at the kernel level of the operating system, granting attackers root-level administrative control while actively masking their presence from traditional security tools.",
    },
    {
      title: "Zero-Day Vulnerabilities",
      category: "malware",
      desc: "Why updating software immediately protects against newly discovered security flaws.",
      fullDetail:
        "A zero-day exploit targets a previously unknown software vulnerability before the vendor has time to create and release an official security patch.",
    },
    {
      title: "Adware & Malvertising Risks",
      category: "malware",
      desc: "How infected web ad networks push drive-by downloads onto vulnerable internet browsers.",
      fullDetail:
        "Malvertising injects malicious code into legitimate online advertising networks, displaying deceptive pop-ups or automatically triggering drive-by malware downloads.",
    },
    {
      title: "Drive-By Download Exploits",
      category: "malware",
      desc: "How simply visiting a compromised website can trigger automatic file downloads.",
      fullDetail:
        "Drive-by downloads exploit browser vulnerabilities when a user lands on a compromised webpage, downloading malware automatically without requiring any click or confirmation.",
    },
    {
      title: "Fileless Malware Attacks",
      category: "malware",
      desc: "How advanced attacks execute in system memory without leaving files on the hard drive.",
      fullDetail:
        "Fileless malware injects malicious code directly into volatile RAM or legitimate operating system processes like PowerShell, leaving no trace on the physical hard drive for traditional antivirus scanners.",
    },

    // Account & Data Privacy (41–50)

    {
      title: "Social Media Privacy Audits",
      category: "privacy",
      desc: "Configuring profile visibility settings to prevent strangers from gathering personal data.",
      fullDetail:
        "Regular privacy audits on social media ensure your birthday, home address, pet names, and phone numbers remain private, preventing attackers from answering security challenge questions.",
    },
    {
      title: "Data Breach Notification Checkers",
      category: "privacy",
      desc: "Using trusted services to check if your email address was leaked in past database hacks.",
      fullDetail:
        "Services like Have I Been Pwned check your email against billions of leaked records from public corporate data breaches, alerting you to update compromised passwords.",
    },
    {
      title: "Secure Cloud Backup Principles",
      category: "privacy",
      desc: "Applying zero-knowledge client-side encryption before uploading sensitive documents to cloud storage.",
      fullDetail:
        "Zero-knowledge cloud storage providers encrypt your files on your local device using a private key only you know, ensuring even the cloud provider cannot read your backed-up data.",
    },
    {
      title: "Browser Tracker Blocking",
      category: "privacy",
      desc: "How tracking scripts follow your web activity across sites and how to block them effectively.",
      fullDetail:
        "Third-party trackers follow your browsing habits across different websites to build detailed behavioral advertising profiles. Using uBlock Origin or privacy browsers blocks these scripts.",
    },
    {
      title: "Smartphone App Permission Audits",
      category: "privacy",
      desc: "Restricting flashlight or game apps from accessing your contacts, location, and microphone.",
      fullDetail:
        "Many mobile apps request unnecessary permissions. Restricting apps to only essential permissions prevents unauthorized data harvesting.",
    },
    {
      title: "Digital Footprint Management",
      category: "privacy",
      desc: "Steps to minimize public personal information indexed by search engines and data brokers.",
      fullDetail:
        "Minimizing your digital footprint involves deleting old unused online accounts, opting out of data broker registries, and limiting public online posts.",
    },
    {
      title: "Disposing Old Hard Drives Safely",
      category: "privacy",
      desc: "Why formatting isn't enough and how drive wiping software permanently erases old data.",
      fullDetail:
        "Standard file deletion or quick formatting leaves data recoverable. Secure disposal requires cryptographic erasure or physical destruction of the storage media.",
    },
    {
      title: "IoT Smart Home Device Security",
      category: "privacy",
      desc: "Isolating smart TVs and smart cameras on a separate guest Wi-Fi network for safety.",
      fullDetail:
        "Smart home appliances often lack robust security patches. Placing them on an isolated guest network prevents compromised IoT devices from accessing your main computer network.",
    },
    {
      title: "Identity Theft Recovery Steps",
      category: "privacy",
      desc: "Immediate steps to take if your personal identity or financial details are compromised.",
      fullDetail:
        "If identity theft occurs, immediately freeze your credit reports, report the fraud to law enforcement, change all core passwords, and alert your financial institutions.",
    },
    {
      title: "Safe Online Shopping Habits",
      category: "privacy",
      desc: "Using virtual credit card numbers and checking domain age before buying from new stores.",
      fullDetail:
        "Protect your finances online by using disposable virtual credit card numbers, verifying store SSL certificates, and researching unknown online vendors before purchasing.",
    },
  ];

  /* =====================================================
       2. THREAT GUIDE — SEARCH AND FILTER
       ===================================================== */

  function initializeThreatGuide() {
    const articlesContainer = document.getElementById("articlesContainer");

    const searchInput = document.getElementById("threatSearch");

    const categoryFilter = document.getElementById("categoryFilter");

    // Stop if this is not the Threat Guide page.

    if (!articlesContainer) return;

    // Display all articles initially.

    renderArticles(articlesData);

    // Read search query from the navbar.

    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get("q");

    if (searchQuery && searchInput) {
      searchInput.value = searchQuery;
      filterArticles();
    }

    // Search while the user types.

    if (searchInput) {
      searchInput.addEventListener("input", filterArticles);
    }

    // Filter when category changes.

    if (categoryFilter) {
      categoryFilter.addEventListener("change", filterArticles);
    }

    // Display article cards.

    function renderArticles(list) {
      articlesContainer.innerHTML = "";

      if (list.length === 0) {
        articlesContainer.innerHTML = `
                    <p class="no-results">
                        No articles found matching your criteria.
                    </p>
                `;

        return;
      }

      list.forEach((article) => {
        // Find the article's original database position.

        const originalIndex = articlesData.indexOf(article);

        const card = document.createElement("div");

        card.className = "card threat-card";

        card.innerHTML = `
                    <span class="category-badge">
                        ${article.category.toUpperCase()}
                    </span>

                    <h3>${article.title}</h3>

                    <p>${article.desc}</p>

                    <button
                        type="button"
                        class="btn-readmore"
                        data-article-index="${originalIndex}"
                    >
                        Read Full Detail &rarr;
                    </button>
                `;

        articlesContainer.appendChild(card);
      });
    }

    // Search and filter articles.

    function filterArticles() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

      const selectedCategory = categoryFilter ? categoryFilter.value : "all";

      const filteredArticles = articlesData.filter((article) => {
        const searchableText = `
                    ${article.title}
                    ${article.desc}
                    ${article.fullDetail}
                `.toLowerCase();

        const matchesSearch = searchableText.includes(query);

        const matchesCategory =
          selectedCategory === "all" || article.category === selectedCategory;

        return matchesSearch && matchesCategory;
      });

      renderArticles(filteredArticles);
    }

    // Handle article button clicks using one event listener.

    articlesContainer.addEventListener("click", (event) => {
      const button = event.target.closest("[data-article-index]");

      if (!button) return;

      const index = Number(button.dataset.articleIndex);

      openDetailModal(index);
    });
  }

  /* =====================================================
       3. THREAT GUIDE — ARTICLE DETAIL MODAL
       ===================================================== */

  function openDetailModal(index) {
    const article = articlesData[index];

    if (!article) return;

    let modal = document.getElementById("detailModal");

    // Create the modal if it does not exist.

    if (!modal) {
      modal = document.createElement("div");

      modal.id = "detailModal";
      modal.className = "modal-overlay";

      document.body.appendChild(modal);
    }

    // Build modal content safely.

    const modalContent = document.createElement("div");

    modalContent.className = "modal-content";

    const category = document.createElement("span");

    category.className = "category-badge";
    category.textContent = article.category.toUpperCase();

    const title = document.createElement("h2");

    title.textContent = article.title;

    const detail = document.createElement("p");

    detail.textContent = article.fullDetail;

    detail.style.margin = "1.2rem 0";
    detail.style.color = "var(--text-primary)";
    detail.style.lineHeight = "1.7";

    const closeButton = document.createElement("button");

    closeButton.type = "button";
    closeButton.className = "btn";
    closeButton.textContent = "Close Details";

    closeButton.style.width = "100%";
    closeButton.style.marginTop = "1rem";

    closeButton.addEventListener("click", closeDetailModal);

    modalContent.append(category, title, detail, closeButton);

    modal.innerHTML = "";

    modal.appendChild(modalContent);

    modal.style.display = "flex";
  }

  // Close modal.

  function closeDetailModal() {
    const modal = document.getElementById("detailModal");

    if (modal) {
      modal.style.display = "none";
    }
  }

  // Close modal by clicking outside its content.

  window.addEventListener("click", (event) => {
    const modal = document.getElementById("detailModal");

    if (modal && event.target === modal) {
      closeDetailModal();
    }
  });

  // Close modal with Escape key.

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDetailModal();
    }
  });

  /* =====================================================
       4. SECURITY QUIZ — QUESTIONS DATABASE
       ===================================================== */

  const quizData = [
    {
      question:
        "1. You get an urgent email from 'Netflix Support' stating your payment failed, with a button 'Update Payment Now'. Sender email is 'support@netfIix-verify.com'. What is the safest response?",
      options: [
        "Click the button immediately to avoid account suspension.",
        "Reply with your credit card details attached.",
        "Check the email address carefully, ignore the link, and check your status directly on Netflix.com.",
        "Forward the email to your friends.",
      ],
      correct: 2,
      explanation:
        "Notice the fake domain name 'netfIix-verify.com'. Never click urgent billing links in unexpected emails.",
    },

    {
      question:
        "2. Which password strategy offers the HIGHEST security against automated hacking bots?",
      options: [
        "P@ssword123!",
        "MyPetName2023",
        "blue-cloud-river-table-jazz (Long Passphrase)",
        "Your birth year followed by your name.",
      ],
      correct: 2,
      explanation:
        "Length is the single most important factor. Long passphrases take centuries for brute-force tools to crack.",
    },

    {
      question:
        "3. You connect to a public Wi-Fi network at a local coffee shop. Which action should you avoid?",
      options: [
        "Logging into your main online banking app without a VPN.",
        "Reading public online news articles.",
        "Checking local weather updates.",
        "Listening to online radio.",
      ],
      correct: 0,
      explanation:
        "Unencrypted public Wi-Fi allows packet sniffing; sensitive banking should only be done via VPN or mobile cellular data.",
    },

    {
      question:
        "4. What is the main purpose of Two-Factor Authentication (2FA)?",
      options: [
        "To make logging in faster.",
        "To require a second form of verification even if an attacker steals your password.",
        "To clean viruses off your smartphone.",
        "To save browser cookies automatically.",
      ],
      correct: 1,
      explanation:
        "2FA ensures that a compromised password alone is not enough to break into your account.",
    },

    {
      question:
        "5. A pop-up window appears on a website warning: 'YOUR COMPUTER IS INFECTED! Call 1-800-XXX to fix now!'. What is this?",
      options: [
        "A genuine Windows system message.",
        "A Tech Support Scam designed to trick you into paying for fake repairs or malware access.",
        "An automatic driver update notification.",
        "An official browser update alert.",
      ],
      correct: 1,
      explanation:
        "Real operating systems never display browser pop-ups asking you to call phone numbers for virus removal.",
    },

    {
      question:
        "6. What does the padlock icon next to a website URL in your browser bar indicate?",
      options: [
        "The website content is 100% safe and verified.",
        "The connection between your device and the site is encrypted using HTTPS.",
        "The website cannot be hacked.",
        "The website is owned by the government.",
      ],
      correct: 1,
      explanation:
        "HTTPS encrypts data in transit. However, bad phishing sites can also have HTTPS padlocks, so always check the domain name!",
    },

    {
      question:
        "7. You receive an SMS from an unknown number: 'Your package is waiting for delivery. Confirm address here: bit.ly/x9y3z'. What attack is this?",
      options: [
        "Vishing",
        "Smishing (SMS Phishing)",
        "Ransomware",
        "Keylogging",
      ],
      correct: 1,
      explanation:
        "Smishing uses SMS text messages with shortened links to steal user login or payment credentials.",
    },

    {
      question: "8. How does Ransomware affect a target computer?",
      options: [
        "It slows down internet connection speeds.",
        "It locks and encrypts user files, demanding money for the decryption key.",
        "It turns off the computer screen backlight.",
        "It deletes browser history automatically.",
      ],
      correct: 1,
      explanation:
        "Ransomware encrypts critical files and displays a payment ransom note.",
    },

    {
      question:
        "9. Why is downloading 'Cracked' or 'Pirated' software dangerous?",
      options: [
        "It makes your computer run too quiet.",
        "Crack executable files frequently bundle hidden trojans, keyloggers, or crypto-miners.",
        "It changes your wallpaper automatically.",
        "It reduces your hard drive storage space permanently.",
      ],
      correct: 1,
      explanation:
        "Hacking groups package malicious backdoors inside free pirated software installers.",
    },

    {
      question:
        "10. What is an Authenticator App (like Google Authenticator) safer than SMS text 2FA?",
      options: [
        "SMS codes can be intercepted via SIM Swapping attacks, whereas app codes are generated locally on your device.",
        "SMS costs extra money.",
        "Authenticator apps work without a battery.",
        "Authenticator apps delete passwords.",
      ],
      correct: 0,
      explanation:
        "SIM swapping allows scammers to transfer your phone number to their SIM card, making SMS 2FA vulnerable.",
    },
  ];

  /* =====================================================
       5. SECURITY QUIZ — QUIZ ENGINE
       ===================================================== */

  function initializeQuiz() {
    const quizBox = document.getElementById("quizBox");

    // Stop if this is not the Quiz page.

    if (!quizBox) return;

    let currentQuestion = 0;
    let score = 0;

    // Display the current question.

    function loadQuiz() {
      // Check whether all questions are completed.

      if (currentQuestion >= quizData.length) {
        showQuizResults();

        return;
      }

      const question = quizData[currentQuestion];

      quizBox.innerHTML = `

                <div class="quiz-progress">

                    <span>
                        Question ${currentQuestion + 1} of ${quizData.length}
                    </span>

                    <span>
                        Score: ${score}
                    </span>

                </div>

                <p class="quiz-question">
                    ${question.question}
                </p>

                <div class="quiz-options">

                    ${question.options
                      .map(
                        (option, index) => `

                        <button
                            type="button"
                            class="option-btn"
                            data-answer="${index}"
                        >
                            ${option}
                        </button>

                    `,
                      )
                      .join("")}

                </div>

            `;
    }

    // Check the selected answer.

    function checkAnswer(selectedAnswer) {
      const question = quizData[currentQuestion];

      if (!question) return;

      if (selectedAnswer === question.correct) {
        score++;

        alert("✅ CORRECT ANSWER!\n\n" + question.explanation);
      } else {
        alert("❌ INCORRECT ANSWER!\n\n" + question.explanation);
      }

      currentQuestion++;

      loadQuiz();
    }

    // Display final quiz results.

    function showQuizResults() {
      let feedback = "";

      if (score >= 8) {
        feedback =
          "🤩 Excellent Cyber Awareness! You know how to identify scams and secure accounts.";
      } else if (score >= 5) {
        feedback =
          "😊 Good effort! Review our Threat Guide and Video Tutorials to strengthen your knowledge.";
      } else {
        feedback =
          "😢 Keep learning! Review our 50 Threat Articles to improve your security awareness.";
      }

      quizBox.innerHTML = `

                <div class="quiz-results">

                    <h2>Quiz Finished!</h2>

                    <p class="quiz-final-score">
                        Your Score:
                        <strong>${score} / ${quizData.length}</strong>
                    </p>

                    <div class="quiz-feedback">

                        <p>
                            <strong>Performance Feedback:</strong>
                        </p>

                        <p>${feedback}</p>

                    </div>

                    <button
                        type="button"
                        class="btn"
                        data-action="restart-quiz"
                    >
                        Restart 10-Question Quiz
                    </button>

                </div>

            `;
    }

    // Handle answer and restart button clicks.

    quizBox.addEventListener("click", (event) => {
      const answerButton = event.target.closest("[data-answer]");

      const restartButton = event.target.closest(
        '[data-action="restart-quiz"]',
      );

      // Restart the quiz.

      if (restartButton) {
        currentQuestion = 0;
        score = 0;

        loadQuiz();

        return;
      }

      // Check the selected answer.

      if (answerButton) {
        const selectedAnswer = Number(answerButton.dataset.answer);

        checkAnswer(selectedAnswer);
      }
    });

    // Start the quiz.

    loadQuiz();
  }

  /* =====================================================
       6. CONTACT FORM — VALIDATION AND SUBMISSION MESSAGE
       ===================================================== */

  function initializeContactForm() {
    const contactForm = document.getElementById("contactForm");

    const formStatus = document.getElementById("formStatus");

    // Stop if this is not the Contact page.

    if (!contactForm) return;

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // Check browser's built-in form validation.

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();

        return;
      }

      // Display the success message.

      if (formStatus) {
        formStatus.style.display = "block";

        formStatus.style.color = "var(--success)";

        formStatus.textContent =
          "Thank you! Your form has been validated successfully. No message was sent.";
      }

      // Clear the form fields.

      contactForm.reset();
    });
  }

  /* =====================================================
       7. INITIALIZE WEBSITE FEATURES
       ===================================================== */

  initializeThreatGuide();

  initializeQuiz();

  initializeContactForm();

  /* =====================================================
       8. GLOBAL FUNCTIONS
       ===================================================== */

  // Keep these functions available if needed by HTML.

  window.openDetailModal = openDetailModal;

  window.closeDetailModal = closeDetailModal;
});
