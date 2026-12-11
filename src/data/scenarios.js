export const ALL_SCENARIOS = [
  // =========================================================
  // SLOT 0: 08:15 AM • BY THE FRONT DOOR
  // =========================================================
  {
    id: 'delivery-sms',
    slot: 0,
    timeOfDay: '08:15 AM',
    phaseLabel: 'Morning • Text Message',
    settingLabel: 'By the Front Door',
    storyIntro: 'You are putting on your shoes by the front door when a delivery text buzzes your phone.',
    channel: 'sms',
    category: 'Fake Link & Panic Trap',
    difficulty: 'Warm-up',
    isScam: true,
    senderName: 'ExpressPost Alert',
    senderDetail: '+1 (480) 555-0194',
    title: 'Package Held at Warehouse',
    hint: 'Look closely at the web address and the urgent deadline.',
    content: {
      messages: [
        {
          id: 'm1',
          text: 'Your package #US-88412 could not be delivered today due to an incomplete street number.',
        },
        {
          id: 'm2',
          text: 'Confirm your address and pay the $1.95 redelivery fee within 12 hours or it will be returned:',
        },
      ],
      linkText: 'https://expresspost-track.support-parcel.vip/confirm',
      redFlags: [
        {
          id: 'sender',
          label: 'Random personal-style phone number (+1 480...)',
          detail: 'Major couriers usually send from short verified codes, not random 10-digit numbers.',
        },
        {
          id: 'url',
          label: 'Sneaky web address (.vip)',
          detail: 'The real website ends in ".vip" (support-parcel.vip), NOT the real courier company.',
        },
        {
          id: 'urgency',
          label: '12-hour panic deadline + small $1.95 fee',
          detail: 'Asking for a tiny fee ($1.95) is a classic trick to steal your whole credit card number.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Tap the link and pay $1.95 quickly so the gift arrives on time.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Ignore the link. If expecting a package, check the store app or official courier website directly.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Reply "STOP" or text back your home address so they can fix it.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'Classic Smishing + Card Trap!',
      explanation:
        'Scammers use AI to blast thousands of convincing delivery texts every morning. Once you type your card details for a tiny $1.95 fee, they capture your card to make huge charges.',
      goldenRule: 'Never tap links in unexpected delivery texts. Always open the real shopping app yourself.',
    },
  },
  {
    id: 'qr-door-trap',
    slot: 0,
    timeOfDay: '08:20 AM',
    phaseLabel: 'Morning • Doorstep QR Flyer',
    settingLabel: 'By the Front Door',
    storyIntro: 'Heading out the front door, you spot a "Missed Parcel / Parking Fine" sticker asking you to scan a QR code.',
    channel: 'browser',
    category: 'QR Code Scam (Quishing)',
    difficulty: 'Warm-up',
    isScam: true,
    senderName: 'City / Parcel QR Scan',
    senderDetail: 'https://parcel-reschedule-pay.top/qr-882',
    title: 'Mystery QR Code Sticker',
    hint: 'QR codes hide the web address until you scan them. Check the domain and fake countdown.',
    content: {
      hasQr: true,
      pageTitle: 'Quick QR Parcel & Fee Portal',
      alertBanner: 'ACTION REQUIRED: Unclaimed parcel & $15 holding fee. Scan and pay within 04:59 to avoid return!',
      redFlags: [
        {
          id: 'address_bar',
          label: 'Suspicious preview URL (.top domain)',
          detail: 'QR codes can lead anywhere! Your phone preview shows ".top" instead of an official postal or city domain.',
        },
        {
          id: 'countdown',
          label: 'Fake countdown + unexpected payment demand',
          detail: 'Stickers slapped on doors or parking meters asking for quick card payments via QR are a fast-growing trap.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Enter your credit card right away so the fee does not double.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Close the preview page. Never pay from random QR stickers—check official tracking or city websites directly.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Send a photo of the QR code to your neighbors so they scan it too.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'QR Code Trap ("Quishing") Avoided!',
      explanation:
        'Scammers print fake QR stickers for parking meters, utility bills, and missed deliveries. Because you cannot read a QR code with your eyes, always check the website preview before tapping.',
      goldenRule: 'Treat unexpected QR codes just like unknown links—check the web address before opening.',
    },
  },

  // =========================================================
  // SLOT 1: 10:40 AM • MORNING STUDY DESK (LEGIT CHECK!)
  // =========================================================
  {
    id: 'clinic-legit',
    slot: 1,
    timeOfDay: '10:40 AM',
    phaseLabel: 'Mid-Morning • Email',
    settingLabel: 'Morning Study Desk',
    storyIntro: 'Sipping morning coffee at your laptop desk, an appointment email chimes in.',
    channel: 'email',
    category: 'Real vs. Suspicious Check',
    difficulty: 'Mindful Check',
    isScam: false,
    senderName: 'Oakwood Family Clinic',
    senderDetail: 'reminders@oakwoodclinic.org',
    title: 'Appointment Reminder for Tomorrow',
    hint: 'Not everything is a scam! Check the sender domain and whether it asks for money, passwords, or strange links.',
    content: {
      subject: 'Reminder: Dental Checkup — Tomorrow at 9:30 AM',
      body: 'Hello! This is a friendly reminder of your routine checkup with Dr. Patel tomorrow at 9:30 AM at Oakwood Family Clinic (Suite 204).',
      note: 'No action or payment is needed. If you need to reschedule, please call our front desk number printed on your clinic card or log into your patient portal directly.',
      redFlags: [
        {
          id: 'domain',
          label: 'Verified official domain (@oakwoodclinic.org)',
          detail: 'Clean, matching organization domain — no weird extra words or misspelled letters.',
          isSafeClue: true,
        },
        {
          id: 'nolink',
          label: 'No login link & no payment demand',
          detail: 'Real reminders tell you to call the official number or open the portal yourself instead of pushing a panic link.',
          isSafeClue: true,
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Mark as phishing immediately and block the clinic forever.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Looks genuine! Keep the reminder, and if you want to double-check, call the clinic number you already saved.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Reply to the email with your Social Security number and insurance photo just in case.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'Good Catch — This One Is Legitimate!',
      explanation:
        'Staying safe does not mean fearing every message. Notice how this email uses a clean official domain, asks for zero passwords or money, and tells you to use the phone number you already trust.',
      goldenRule: 'Safe messages never rush you into clicking a link to enter passwords or card numbers.',
    },
  },
  {
    id: 'pharmacy-legit',
    slot: 1,
    timeOfDay: '10:45 AM',
    phaseLabel: 'Mid-Morning • Email',
    settingLabel: 'Morning Study Desk',
    storyIntro: 'Checking your inbox over coffee, a prescription pickup notice arrives.',
    channel: 'email',
    category: 'Real vs. Suspicious Check',
    difficulty: 'Mindful Check',
    isScam: false,
    senderName: 'GreenLeaf Pharmacy',
    senderDetail: 'notify@greenleafpharmacy.com',
    title: 'Prescription Ready at Local Counter',
    hint: 'Check whether this email pressures you to pay online or simply informs you calmly.',
    content: {
      subject: 'Your prescription #RX-410 is ready for pickup',
      body: 'Hi there! Your routine refill is ready at the GreenLeaf Pharmacy counter on Main Street. Open today until 7:00 PM.',
      note: 'Pay at the counter when you pick up. No online payment or link click is required. Questions? Call the number on your pill bottle.',
      redFlags: [
        {
          id: 'domain',
          label: 'Clean matching pharmacy address (@greenleafpharmacy.com)',
          detail: 'No strange typos or random numbers in the sender address.',
          isSafeClue: true,
        },
        {
          id: 'nolink',
          label: 'Zero clickable payment links & tells you to call bottle number',
          detail: 'Asking you to pay in person or use a trusted phone number is a great sign of legitimacy.',
          isSafeClue: true,
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Delete it and panic because every email is an AI scam.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Safe message! Drop by the counter as usual or call the pharmacy number on your label to confirm.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Reply with your credit card number so they can charge it early.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'Real Message — No Panic Needed!',
      explanation:
        'Legitimate businesses rarely force you through urgent links to hand over money or passwords. Learning what safe messages look like helps you stay confident online.',
      goldenRule: 'Real alerts let you verify through an address, app, or phone number you already know.',
    },
  },

  // =========================================================
  // SLOT 2: 01:15 PM • LIVING ROOM SOFA
  // =========================================================
  {
    id: 'deepfake-feed',
    slot: 2,
    timeOfDay: '01:15 PM',
    phaseLabel: 'Afternoon • Social Video',
    settingLabel: 'Living Room Sofa',
    storyIntro: 'Relaxing on the sofa after lunch, a viral doctor giveaway video pops into your feed.',
    channel: 'social',
    category: 'AI Deepfake Video',
    difficulty: 'Medium',
    isScam: true,
    senderName: 'Dr. Marcus Wellness',
    senderDetail: '@drmarcus_daily_tips99',
    title: 'Viral "Miracle" & Giveaway Video',
    hint: 'Check the account handle, the unnatural mouth/lighting clues, and the identical comments.',
    content: {
      caption: 'BREAKING: I am giving away free $500 health grants + my secret joint-pain formula today ONLY! Tap "Claim Grant" before midnight!',
      videoSpeech: 'Hello friends! Tap the link right now to claim your five hundred dollar grant before midnight!',
      likes: '14.2K',
      comments: [
        { user: 'susan_k_2026', text: 'Thank you doctor!! I got my $500 in 2 minutes!!' },
        { user: 'robert_m_881', text: 'Thank you doctor!! I got my $500 in 2 minutes!!' },
      ],
      redFlags: [
        {
          id: 'handle',
          label: 'Copycat username (@drmarcus_daily_tips99)',
          detail: 'Scammers steal a famous doctor or celebrity video and post it from a brand-new lookalike account with extra numbers.',
        },
        {
          id: 'video',
          label: 'Glitchy lip-sync + robotic cadence',
          detail: 'AI deepfakes often have stiff blinking, weird mouth blur, or audio that sounds slightly unnatural.',
        },
        {
          id: 'bots',
          label: 'Word-for-word identical bot comments',
          detail: 'Real people do not type the exact same punctuation! Fake comments are posted by bots to trick you into trusting the video.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Tap "Claim Grant" quickly — there are 14,000 likes so it must be real.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Share it to the family group chat so everyone can try it.',
        correct: false,
      },
      {
        id: 'c',
        text: 'Do not tap or share. Close it and report the impersonator account.',
        correct: true,
      },
    ],
    debrief: {
      headline: 'That Was an AI Deepfake Ad!',
      explanation:
        'AI can now copy any celebrity, doctor, or news anchor face and voice in minutes. Scammers pair fake videos with thousands of bought likes and copy-paste bot comments to make it look trustworthy.',
      goldenRule: 'If a famous person is offering free money or miracle cures in a social ad, it is a deepfake scam.',
    },
  },
  {
    id: 'wrong-number-chat',
    slot: 2,
    timeOfDay: '01:25 PM',
    phaseLabel: 'Afternoon • Text Message',
    settingLabel: 'Living Room Sofa',
    storyIntro: 'Lounging on the sofa, a friendly text from a stranger asks if you are someone else.',
    channel: 'sms',
    category: 'AI "Wrong Number" Trap',
    difficulty: 'Medium',
    isScam: true,
    senderName: 'Unknown Number',
    senderDetail: '+1 (312) 555-0147',
    title: 'The Friendly "Wrong Number"',
    hint: 'Why would a wrong number immediately try to become best friends or talk about easy crypto profits?',
    content: {
      messages: [
        {
          id: 'm1',
          text: 'Hi! Is this Elena from the Saturday gardening club? Sorry if I saved the wrong number!',
        },
        {
          id: 'm2',
          text: 'Oh my mistake! You seem so warm and kind though. I run a small gold & crypto fund—want me to show you how I earn daily?',
        },
      ],
      linkText: 'https://chat-private-vip.wealth-circle.xyz/join',
      redFlags: [
        {
          id: 'sender',
          label: 'Total stranger (+1 312...) acting overly friendly',
          detail: 'A genuine wrong number just says "Sorry, wrong person" and stops texting.',
        },
        {
          id: 'urgency',
          label: 'Fast pivot from "wrong number" to easy money',
          detail: 'AI chatbots run thousands of these friendly "pig-butchering" openers to lure lonely or polite people into fake investment apps.',
        },
        {
          id: 'url',
          label: 'Sketchy private invite link (.xyz)',
          detail: 'Moving you to private chat apps or fake investment portals is step two of the scam.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Politely keep chatting and check out their "easy daily profits" link.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Do not reply or tap the link. Delete and block the number.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Tell them your real name, city, and where you bank so they know who you are.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'You Spotted an AI "Wrong Number" Bot!',
      explanation:
        'Scammers use AI chatbots to start polite "wrong number" texts. Once you reply, they build trust over days or weeks before steering you into a fake investment site that steals your savings.',
      goldenRule: 'If a "wrong number" keeps flattering you or brings up investing, stop replying and block.',
    },
  },

  // =========================================================
  // SLOT 3: 04:30 PM • UNPACKING GROCERIES (AI VOICE CLONE)
  // =========================================================
  {
    id: 'voice-clone',
    slot: 3,
    timeOfDay: '04:30 PM',
    phaseLabel: 'Late Afternoon • Voice Call',
    settingLabel: 'Unpacking Groceries',
    storyIntro: 'Your hands are busy unpacking groceries at the counter when your phone rings urgently.',
    channel: 'call',
    category: 'AI Voice Impersonation',
    difficulty: 'Hard',
    isScam: true,
    senderName: 'Unknown Caller',
    senderDetail: 'Caller ID Hidden / +1 (917) 555-0138',
    title: 'Panicked "Grandson" Needs Cash',
    hint: 'Answer the call, try asking the Family Safe Word, and check the caller ID.',
    content: {
      callerAlias: 'Sounds like: Leo (Grandson)',
      transcript:
        'Hey... it is Leo! Please do not freak out, I got into a minor fender bender and my phone broke, I am calling from a stranger phone. The tow driver needs $450 on Zelle or Venmo right now or they will impound my car! Please do not tell Mom yet!',
      safeWordReply:
        'Uhh... I do not have time for silly code words right now! The tow truck is literally leaving! Please just send the $450!',
      redFlags: [
        {
          id: 'unknown_num',
          label: 'Calling from an unknown number ("my phone broke")',
          detail: 'With just 5 seconds of someone speaking on social media or voicemail, AI can clone a loved one voice.',
        },
        {
          id: 'secrecy',
          label: '"Do not tell Mom" + pay via instant transfer',
          detail: 'Scammers demand secrecy and instant apps (Zelle, gift cards, crypto) because those payments cannot be reversed.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Send half ($200) right now so Leo stays safe, then ask questions later.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Hang up immediately. Call Leo saved real number directly—or insist on your secret Family Safe Word!',
        correct: true,
      },
      {
        id: 'c',
        text: 'Ask the caller "Are you a robot?" and wait for them to admit it.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'AI Voice Clone Defeated!',
      explanation:
        'Even if a voice sounds 100% like your child, grandchild, or spouse, AI voice cloning only needs a short clip from social media. Notice how the caller panicked and dodged when asked for a Family Safe Word!',
      goldenRule: 'Pick a "Family Safe Word" tonight! If someone calls in panic, hang up and call their real saved contact.',
    },
  },
  {
    id: 'voice-clone-boss',
    slot: 3,
    timeOfDay: '04:40 PM',
    phaseLabel: 'Late Afternoon • Voice Call',
    settingLabel: 'Unpacking Groceries',
    storyIntro: 'Putting groceries away, a voice sounding just like your close friend or boss calls in a rush.',
    channel: 'call',
    category: 'AI Voice Gift-Card Trap',
    difficulty: 'Hard',
    isScam: true,
    senderName: 'New Temp Number',
    senderDetail: '+1 (646) 555-0182',
    title: 'Urgent Gift Cards Favor',
    hint: 'Answer the call and ask a verification question. Real friends or bosses never ask you to read gift card codes.',
    content: {
      callerAlias: 'Sounds like: Sarah (Close Friend)',
      transcript:
        'Hey! Sorry to bug you—I am stuck in a loud meeting and my wallet app froze. Can you grab three $100 Apple gift cards at the store and read me the codes on the back? I will pay you back tonight, promise! Keep it quiet!',
      safeWordReply:
        'Whoa, why are you asking weird questions? Just grab the gift cards before the store closes, I am counting on you!',
      redFlags: [
        {
          id: 'unknown_num',
          label: 'New unfamiliar phone number',
          detail: 'Voice clones often come from unfamiliar numbers with an excuse like "in a meeting" or "new phone".',
        },
        {
          id: 'secrecy',
          label: 'Asking for gift card codes + secrecy',
          detail: 'No real boss, friend, or agency asks for payment via gift card PINs. Once read aloud, the cash is gone forever.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Buy one $100 gift card to help out quickly.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Hang up and message or call Sarah through her real saved contact to verify.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Send a photo of your debit card instead so she can buy them herself.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'Gift Card + Voice Clone Trap Blocked!',
      explanation:
        'Scammers clone voices of friends, pastors, or bosses and ask for gift cards because gift card codes are untraceable cash.',
      goldenRule: 'Anyone asking you to buy gift cards and read the numbers is 100% a scammer—even if you recognize the voice.',
    },
  },

  // =========================================================
  // SLOT 4: 07:10 PM • EVENING LOUNGE
  // =========================================================
  {
    id: 'fake-bank',
    slot: 4,
    timeOfDay: '07:10 PM',
    phaseLabel: 'Evening • Browser Pop-up',
    settingLabel: 'Evening Lounge',
    storyIntro: 'Winding down under the evening lamp, a flashing red bank warning interrupts your browsing.',
    channel: 'browser',
    category: 'Fake Login Website',
    difficulty: 'Hard',
    isScam: true,
    senderName: 'In-App Browser',
    senderDetail: 'https://secure-metrobank.account-check-id.com/login',
    title: 'Suspicious $890 Purchase Alert',
    hint: 'Tap the browser address bar at the top and inspect the scare tactics on the page.',
    content: {
      pageTitle: 'MetroBank Security Verification',
      alertBanner: 'WARNING: $890.00 charge pending in Florida. Verify immediately or your account will be frozen in 04:59!',
      redFlags: [
        {
          id: 'address_bar',
          label: 'Tricky domain: account-check-id.com',
          detail: 'Even with a padlock icon, look right before ".com": the real owner is "account-check-id.com", NOT "metrobank.com"!',
        },
        {
          id: 'countdown',
          label: 'Fake ticking 5-minute countdown timer',
          detail: 'Real banks do not put giant red countdown clocks on login screens to scare you into typing your PIN.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Type your username and password quickly before the 5-minute timer hits zero.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Close this browser tab, open your official MetroBank phone app (or call the number on the back of your bank card).',
        correct: true,
      },
      {
        id: 'c',
        text: 'Check if there is a padlock icon—if there is a padlock, the site is 100% real.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'A Padlock Icon Only Means Encrypted — Not Honest!',
      explanation:
        'Anyone, including scammers, can get a free padlock icon for a fake website in 5 minutes. Always look at the words right before ".com" or ".org", or better yet, close the browser and open your real banking app.',
      goldenRule: 'Never log into your bank from a pop-up or link. Use your official app or the number on the back of your card.',
    },
  },
  {
    id: 'fake-job-popup',
    slot: 4,
    timeOfDay: '07:15 PM',
    phaseLabel: 'Evening • Browser Pop-up',
    settingLabel: 'Evening Lounge',
    storyIntro: 'Scrolling on your chair in the evening, a shiny "Easy Work-From-Home Pay" page pops up.',
    channel: 'browser',
    category: 'AI Task / Job Scam',
    difficulty: 'Hard',
    isScam: true,
    senderName: 'In-App Browser',
    senderDetail: 'https://remote-likes-hr.global-tasks-pay.net/apply',
    title: '$180/Day Liking Videos?',
    hint: 'Check the web address and notice why an "easy job" uses a fake urgency countdown.',
    content: {
      pageTitle: 'Global Media Remote Reviewer',
      alertBanner: 'CONGRATS! 2 spots left in your area: Earn $180/day liking short videos! Pay $25 activation deposit before timer ends!',
      redFlags: [
        {
          id: 'address_bar',
          label: 'Unrelated domain: global-tasks-pay.net',
          detail: 'Real employers do not hire through random ".net" pop-up websites with generic names.',
        },
        {
          id: 'countdown',
          label: '"$180/day for liking videos" + $25 deposit',
          detail: 'Real jobs NEVER ask YOU to pay a deposit or registration fee to start working!',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Pay the $25 deposit—you will make it back in 2 hours of liking videos!',
        correct: false,
      },
      {
        id: 'b',
        text: 'Close the page. Real employers never ask workers to pay upfront fees to get paid.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Enter your bank routing number so they can send your first $180.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'Fake "Task Scam" Avoided!',
      explanation:
        'Task scams promise big pay for simple clicks. They often even let you withdraw $10 at first to hook you, before demanding hundreds of dollars in "deposits" that vanish.',
      goldenRule: 'If a job promises easy daily cash and asks you to pay a fee or deposit first, it is a scam.',
    },
  },

  // =========================================================
  // SLOT 5: 09:45 PM • BEDSIDE BEFORE SLEEP (BOSS COMBO)
  // =========================================================
  {
    id: 'boss-combo',
    slot: 5,
    timeOfDay: '09:45 PM',
    phaseLabel: 'Night • BOSS LEVEL (Combo Attack)',
    settingLabel: 'Bedside Before Sleep',
    storyIntro: 'Almost ready for bed in the warm night light when a bank call and SMS hit at the exact same moment.',
    channel: 'combo',
    category: 'Multi-Channel AI OTP Trap',
    difficulty: 'Boss Level',
    isScam: true,
    senderName: 'Bank Fraud Desk + Live SMS',
    senderDetail: 'Spoofed Caller ID: "MetroBank Support"',
    title: 'The 6-Digit Code Switcheroo',
    hint: 'Answer the call, listen carefully, and compare what the voice asks for vs. what the SMS warns.',
    content: {
      smsCode: 'MetroBank: Your ONE-TIME verification code is 482910. NEVER share this code with anyone, including bank staff.',
      callerSpeech:
        'Good evening! This is Alex from MetroBank Fraud Prevention. We just blocked a hacker trying to enter your account. To cancel that hacker transfer right now, please read back the 6-digit verification code we just sent to your phone.',
      redFlags: [
        {
          id: 'caller_id_spoof',
          label: 'Caller ID says "MetroBank" (Spoofed!)',
          detail: 'Scammers can fake Caller ID names on your screen so it looks like your real bank is calling.',
        },
        {
          id: 'otp_mismatch',
          label: 'SMS says "NEVER share this code", caller asks for it!',
          detail: 'The scammer triggered a password reset on YOUR real account and needs you to read your private code so they can break in.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Read the 6-digit code (482910) aloud so the nice agent can block the hacker.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Say nothing, hang up, and NEVER share a 6-digit code over the phone—call the number on your bank card if worried.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Read only the first 3 digits so it is safer.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'You Survived the Boss-Level Combo Attack!',
      explanation:
        'This is one of the fastest-growing AI scams today: attackers spoof your bank name on Caller ID and use smooth, polite AI voices to talk you into reading a real 6-digit security code. Remember: your real bank will NEVER ask for that code.',
      goldenRule: 'A 6-digit code is the key to your front door. Real bank staff will NEVER ask you to read it aloud.',
    },
  },
  {
    id: 'boss-tech-combo',
    slot: 5,
    timeOfDay: '09:50 PM',
    phaseLabel: 'Night • BOSS LEVEL (Combo Attack)',
    settingLabel: 'Bedside Before Sleep',
    storyIntro: 'About to turn off the bedside lamp when an urgent "Apple/Microsoft Security" call and text arrive together.',
    channel: 'combo',
    category: 'Tech Support + Remote App Trap',
    difficulty: 'Boss Level',
    isScam: true,
    senderName: 'Account Recovery + SMS',
    senderDetail: 'Spoofed Caller ID: "Account Shield"',
    title: 'Fake Virus & Remote Control Trap',
    hint: 'Compare the polite caller asking to install a screen-sharing app against the password-reset SMS.',
    content: {
      smsCode: 'AccountShield: Password reset code 719304. Did not request this? Do NOT share this code with anyone calling you.',
      callerSpeech:
        'Hello, this is Jordan from Security Support. Someone in another country just infected your phone. Read me your 6-digit reset code and download our screen-share app right now so I can protect your savings.',
      redFlags: [
        {
          id: 'caller_id_spoof',
          label: 'Unsolicited "Security Support" call at night',
          detail: 'Apple, Google, Microsoft, and banks NEVER cold-call you late at night asking to remote-control your phone.',
        },
        {
          id: 'otp_mismatch',
          label: 'Asking for your reset code + screen-sharing app',
          detail: 'Giving a stranger your code or screen-share access lets them lock you out and drain your accounts.',
        },
      ],
    },
    choices: [
      {
        id: 'a',
        text: 'Install the screen-share app and read the code so they can fix your phone.',
        correct: false,
      },
      {
        id: 'b',
        text: 'Hang up immediately, never install remote-control apps for callers, and never share the code.',
        correct: true,
      },
      {
        id: 'c',
        text: 'Text the code back to prove you own the phone.',
        correct: false,
      },
    ],
    debrief: {
      headline: 'Tech Support Combo Defeated!',
      explanation:
        'Scammers attack late at night when you are sleepy. Real tech companies never call out of the blue asking for reset codes or remote access to your phone.',
      goldenRule: 'Never install screen-sharing apps or read reset codes for anyone who calls you unexpectedly.',
    },
  },
];

export const SCENARIOS = ALL_SCENARIOS.filter((_, idx) => idx % 2 === 0);

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildGameRun(runIndex = 0) {
  const letters = ['a', 'b', 'c'];
  const picked = [];
  for (let slot = 0; slot < 6; slot++) {
    const candidates = ALL_SCENARIOS.filter((s) => s.slot === slot);
    const chosen =
      runIndex === 0
        ? candidates[0]
        : runIndex === 1 && candidates[1]
        ? candidates[1]
        : candidates[Math.floor(Math.random() * candidates.length)];

    const shuffledChoices = shuffleArray(chosen.choices).map((ch, i) => ({
      ...ch,
      id: letters[i] || ch.id,
    }));

    picked.push({
      ...chosen,
      choices: shuffledChoices,
    });
  }
  return picked;
}

export function getRankInfo(scorePercent) {
  if (scorePercent >= 85) {
    return {
      rank: 'Family Cyber Shield',
      emoji: '🛡️',
      color: 'text-emerald-700',
      bg: 'bg-emerald-50 border-emerald-200',
      summary: 'Amazing instincts! You spotted the AI tricks and knew how to verify safely.',
    };
  }
  if (scorePercent >= 60) {
    return {
      rank: 'Sharp-Eyed Skeptic',
      emoji: '🔍',
      color: 'text-amber-700',
      bg: 'bg-amber-50 border-amber-200',
      summary: 'Great job! Most scammers could not fool you, and a quick second check keeps you bulletproof.',
    };
  }
  if (scorePercent >= 35) {
    return {
      rank: 'Almost Fooled by AI',
      emoji: '🤖',
      color: 'text-orange-700',
      bg: 'bg-orange-50 border-orange-200',
      summary: 'Today scams are super sneaky! Playing one more round will lock these golden rules into memory.',
    };
  }
  return {
    rank: 'Gave Away the Wi-Fi Password',
    emoji: '😅',
    color: 'text-rose-700',
    bg: 'bg-rose-50 border-rose-200',
    summary: 'Uh oh — the scammers had a field day! Good thing this was practice. Try again and protect your phone!',
  };
}
