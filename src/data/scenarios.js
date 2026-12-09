export const SCENARIOS = [
  {
    id: 'delivery-sms',
    settingLabel: 'By the Front Door',
    storyIntro: 'You are putting on your shoes by the front door when a delivery text buzzes your phone.',
    timeOfDay: '08:15 AM',
    phaseLabel: 'Morning • Text Message',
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
    id: 'clinic-legit',
    settingLabel: 'Morning Study Desk',
    storyIntro: 'Sipping morning coffee at your laptop desk, an appointment email chimes in.',
    timeOfDay: '10:40 AM',
    phaseLabel: 'Mid-Morning • Email',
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
    id: 'deepfake-feed',
    settingLabel: 'Living Room Sofa',
    storyIntro: 'Relaxing on the sofa after lunch, a viral doctor giveaway video pops into your feed.',
    timeOfDay: '01:15 PM',
    phaseLabel: 'Afternoon • Social Video',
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
      videoBadge: 'AI Lip-Sync Glitch Detected',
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
          label: 'Robotic voice + blurry mouth movement',
          detail: 'AI deepfakes often have stiff facial expressions, weird teeth blur, or words that do not match natural breathing.',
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
    id: 'voice-clone',
    settingLabel: 'Unpacking Groceries',
    storyIntro: 'Your hands are busy unpacking groceries at the counter when your phone rings urgently.',
    timeOfDay: '04:30 PM',
    phaseLabel: 'Late Afternoon • Voice Call',
    channel: 'call',
    category: 'AI Voice Impersonation',
    difficulty: 'Hard',
    isScam: true,
    senderName: 'Unknown Caller',
    senderDetail: 'Caller ID Hidden / +1 (917) 555-0138',
    title: 'Panicked "Grandson / Child" Needs Cash',
    hint: 'Press Play to hear the simulated AI voice, check the caller ID, and notice the high-pressure panic.',
    content: {
      callerAlias: 'Sounds like: Leo (Family)',
      transcript:
        'Hey... it is Leo! Please do not freak out, I got into a minor fender bender and my phone broke, I am calling from a stranger phone. The tow driver needs $450 on Zelle or Venmo right now or they will impound my car! Please do not tell Mom yet!',
      redFlags: [
        {
          id: 'unknown_num',
          label: 'Calling from an unknown number ("my phone broke")',
          detail: 'With just 5 seconds of someone speaking on Instagram/TikTok/voicemail, AI can clone a loved one voice.',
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
        text: 'Hang up immediately. Call Leo saved real number directly—or ask for your secret Family Safe Word!',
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
        'Even if a voice sounds 100% like your child, grandchild, or spouse, AI voice cloning only needs a short clip from social media. Scammers create panic so you do not stop to verify.',
      goldenRule: 'Pick a "Family Safe Word" tonight! If someone calls in panic, hang up and call their real saved contact.',
    },
  },
  {
    id: 'fake-bank',
    settingLabel: 'Evening Lounge',
    storyIntro: 'Winding down under the evening lamp, a flashing red bank warning interrupts your browsing.',
    timeOfDay: '07:10 PM',
    phaseLabel: 'Evening • Browser Pop-up',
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
    id: 'boss-combo',
    settingLabel: 'Bedside Before Sleep',
    storyIntro: 'Almost ready for bed in the warm night light when a bank call and SMS hit at the exact same moment.',
    timeOfDay: '09:45 PM',
    phaseLabel: 'Night • BOSS LEVEL (Combo Attack)',
    channel: 'combo',
    category: 'Multi-Channel AI OTP Trap',
    difficulty: 'Boss Level',
    isScam: true,
    senderName: 'Bank Fraud Desk + Live SMS',
    senderDetail: 'Spoofed Caller ID: "MetroBank Support"',
    title: 'The 6-Digit Code Switcheroo',
    hint: 'Two messages arrive together: a real 6-digit code SMS + a smooth AI caller asking you to read it aloud.',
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
];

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
