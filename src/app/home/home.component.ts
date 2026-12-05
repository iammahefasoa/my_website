import { Component } from '@angular/core';

export interface CoursePlan {
  id: string;
  badge: string;
  icon: string;
  title: string;
  tagline: string;
  outcome: string;
  price: string;
  priceSub: string;
  duration: string;
  curriculum: {
    week: string;
    title: string;
    description: string;
  }[];
  features: string[];
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  // Madagascar country code (+261) without leading zero
  whatsappNumber: string = '261320216307';

  // Day 1 Free Registration Form Model
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  device: 'android' | 'iphone' | 'windows' | 'mac' = 'android';
  formSubmittedAttempt: boolean = false;

  // Legacy contact form fields
  name: string = '';
  message: string = '';
  submitted: boolean = false;

  selectedGoalId: string = 'beginner';

  get challenge(): string {
    return this.selectedGoalId;
  }
  set challenge(val: string) {
    this.selectedGoalId = val;
  }

  courses: Record<string, CoursePlan> = {
    beginner: {
      id: 'beginner',
      badge: 'Ground Zero • Starting From Scratch',
      icon: '🌱',
      title: 'Ground Zero to Confident English',
      tagline: 'Start from absolute scratch and speak your first real sentences without fear or grammar freeze.',
      outcome: 'Go from knowing isolated words to holding your first 5-minute everyday English conversation naturally.',
      price: '149,000 MGA',
      priceSub: 'Monthly program • 100% Free on Day 1',
      duration: '30 Days (28 Daily Audio Lessons + Anki Decks)',
      features: [
        '28 Daily WhatsApp audio micro-lessons (15-20 mins/day)',
        'Custom Spaced Repetition (Anki) deck configured for your device',
        'Daily 1-on-1 voice note feedback & pronunciation corrections',
        '1-on-1 Milestone Diagnostic & Speaking Call on Day 30',
        'Direct spoken reflex drills — zero boring grammar theory',
      ],
      curriculum: [
        {
          week: 'Week 1',
          title: 'Mouth Mechanics & First 100 Core Words',
          description: 'Master English sound positions (vowels, tongue shapes) and the top 100 spoken words that cover 50% of real conversation.',
        },
        {
          week: 'Week 2',
          title: 'Survival Sentence Frames & Breaking Translation',
          description: 'Learn spoken sentence patterns and natural contractions so you stop translating word-for-word in your head.',
        },
        {
          week: 'Week 3',
          title: 'Daily Life Routines & Spontaneous Answers',
          description: 'Handle greetings, asking for help, ordering, and answering questions quickly without long awkward pauses.',
        },
        {
          week: 'Week 4',
          title: 'First 5-Minute Unscripted Talk & Milestone Review',
          description: 'Hold your first live conversation without freezing and complete your personalized 1-on-1 milestone check-in.',
        },
      ],
    },
    restarter: {
      id: 'restarter',
      badge: 'Fast Memory Reactivation',
      icon: '🔄',
      title: 'The Restarter: Passive Memory to Spoken Reflex',
      tagline: 'Re-awaken years of forgotten English and transform passive understanding into fluent speaking.',
      outcome: 'Unlock the English trapped in your head and speak spontaneously in professional and casual settings.',
      price: '149,000 MGA',
      priceSub: 'Monthly program • 100% Free on Day 1',
      duration: '30 Days (28 Daily Audio Lessons + Anki Decks)',
      features: [
        '28 Daily WhatsApp audio micro-lessons (15-20 mins/day)',
        'Spaced Repetition reactivation deck tailored to your device',
        'Daily 1-on-1 voice note feedback on phrasing & rhythm',
        '1-on-1 Video diagnostic & spoken fluency audit',
        'Elimination of hesitation, pauses, and fear of mistakes',
      ],
      curriculum: [
        {
          week: 'Week 1',
          title: 'Clearing the Rust & Rapid SRS Recall',
          description: 'Quickly reactivate 300+ forgotten vocabulary items through spaced repetition cards.',
        },
        {
          week: 'Week 2',
          title: 'Natural Phrasing & Contraction Mastery',
          description: "Switch from bookish textbook English to natural spoken flow (gonna, wanna, didn't, haven't).",
        },
        {
          week: 'Week 3',
          title: 'Narrative & Storytelling Drills',
          description: 'Learn to describe your day, past experiences, and future plans smoothly without getting stuck.',
        },
        {
          week: 'Week 4',
          title: 'Confident Real-World Flow & 1-on-1 Session',
          description: 'Eliminate speaking anxiety in front of others and complete your personal progress audit.',
        },
      ],
    },
    pronunciation: {
      id: 'pronunciation',
      badge: 'High Impact Clarity',
      icon: '🗣️',
      title: 'Clarity, Accent & Native Ear Training',
      tagline: 'Master mouth mechanics, rhythm, and connected speech so you speak clearly and understand fast English effortlessly.',
      outcome: "Never hear 'Excuse me, could you repeat that?' again and decode fast spoken English with ease.",
      price: '149,000 MGA',
      priceSub: 'Monthly program • 100% Free on Day 1',
      duration: '30 Days (28 Daily Audio Lessons + Anki Decks)',
      features: [
        '28 Daily WhatsApp audio micro-lessons (15-20 mins/day)',
        'Pronunciation Trainer flashcard deck with native audio',
        'Personal audio feedback analyzing your mouth & tongue positioning',
        '1-on-1 Accent & Intonation milestone session',
        'Connected speech rules (linking, reduction, elision)',
      ],
      curriculum: [
        {
          week: 'Week 1',
          title: 'The Secret Vowels & The Schwa /ə/',
          description: 'Isolate the English vowel positions and the unstressed Schwa sound that native speakers use for natural rhythm.',
        },
        {
          week: 'Week 2',
          title: 'Tricky Consonants (TH, R, L, V, P/B)',
          description: 'Direct mouth mechanics for the consonants that French and Malagasy speakers struggle with most.',
        },
        {
          week: 'Week 3',
          title: 'Connected Speech & Word Linking',
          description: "Learn why 'what do you want' sounds like 'whaddya want' — uncover the linking rules never taught in school.",
        },
        {
          week: 'Week 4',
          title: 'Music, Pitch & Fast Listening Comprehension',
          description: 'Train your ear to catch fast speech in podcasts, movies, and zoom calls with clarity.',
        },
      ],
    },
    fluency: {
      id: 'fluency',
      badge: 'Conversational Fluency',
      icon: '⚡',
      title: 'Conversational Reflex & Spoken Fluency',
      tagline: 'Stop freezing, stop overthinking grammar, and speak with the same natural ease as your native language.',
      outcome: 'Think directly in English without internal translation and participate confidently in spontaneous discussions.',
      price: '149,000 MGA',
      priceSub: 'Monthly program • 100% Free on Day 1',
      duration: '30 Days (28 Daily Audio Lessons + Anki Decks)',
      features: [
        '28 Daily WhatsApp audio micro-lessons (15-20 mins/day)',
        'Advanced Colloquial Spaced Repetition deck for your device',
        'Daily voice note feedback on speed, vocabulary nuance, and flow',
        '1-on-1 Live debate & spontaneous conversation session',
        'Instant conversational frame templates',
      ],
      curriculum: [
        {
          week: 'Week 1',
          title: 'Instinctive Conversational Fillers & Starters',
          description: "Buy thinking time naturally without saying 'uhhh' or pausing awkwardly.",
        },
        {
          week: 'Week 2',
          title: 'Active Vocabulary Expansion via SRS',
          description: 'Replace generic words (good, bad, nice) with precise, expressive everyday phrases.',
        },
        {
          week: 'Week 3',
          title: 'Expressing Opinions, Nuance & Disagreement',
          description: 'Learn diplomatic, natural ways to agree, disagree, explain logic, and persuade in English.',
        },
        {
          week: 'Week 4',
          title: 'Unscripted 15-Minute Live Session',
          description: 'Demonstrate spontaneous reflex in a live 1-on-1 discussion with Mahefasoa.',
        },
      ],
    },
    specific: {
      id: 'specific',
      badge: 'Career & Executive',
      icon: '🩺',
      title: 'Career & Professional English (Tech, Medical, Business)',
      tagline: 'Specialized vocabulary, international meetings, client communication, and interview mastery.',
      outcome: 'Present your expertise with authority, command international zoom meetings, and write crisp messages.',
      price: '149,000 MGA',
      priceSub: 'Monthly program • 100% Free on Day 1',
      duration: '30 Days (28 Daily Audio Lessons + Anki Decks)',
      features: [
        '28 Daily WhatsApp audio micro-lessons tailored to your field',
        'Custom industry vocabulary deck (Medical, Tech, or Business)',
        'Daily voice note roleplays simulating real work scenarios',
        '1-on-1 Mock Interview / Presentation Rehearsal',
        'International professional etiquette & polite phrasing',
      ],
      curriculum: [
        {
          week: 'Week 1',
          title: 'Pronunciation & Executive Clarity',
          description: 'Eliminate pronunciation ambiguities on professional terms so foreign clients understand you immediately.',
        },
        {
          week: 'Week 2',
          title: 'Specialized Industry Vocabulary',
          description: 'Master the exact terms, acronyms, and modern phrasing used in your specific career field.',
        },
        {
          week: 'Week 3',
          title: 'Meeting Mastery & Concise Updates',
          description: 'How to lead standups, present progress, handle tricky questions, and send professional follow-ups.',
        },
        {
          week: 'Week 4',
          title: 'Mock Pitch, Interview & Final Assessment',
          description: 'Live 1-on-1 simulation of a job interview, client call, or medical consultation.',
        },
      ],
    },
  };

  challenges = [
    { value: 'beginner', label: 'Complete Beginner (Starting from zero)' },
    { value: 'restarter', label: 'False Beginner (Studied before, forgot almost everything)' },
    { value: 'pronunciation', label: 'Pronunciation & Sounds (Need clear speech & comprehension)' },
    { value: 'fluency', label: 'Conversational Fluency (Stop freezing, expand vocabulary)' },
    { value: 'specific', label: 'Specific Purposes (Medical, Tech, Career English)' },
  ];

  get currentCourse(): CoursePlan {
    return this.courses[this.selectedGoalId] || this.courses['beginner'];
  }

  selectGoal(goalValue: string): void {
    this.selectedGoalId = goalValue;
    this.scrollToSection('course-detail');
  }

  setDevice(selectedDevice: 'android' | 'iphone' | 'windows' | 'mac'): void {
    this.device = selectedDevice;
  }

  getDeviceLabel(): string {
    switch (this.device) {
      case 'iphone':
        return 'iPhone (iOS)';
      case 'android':
        return 'Android';
      case 'windows':
        return 'Windows PC';
      case 'mac':
        return 'MacBook / Mac';
      default:
        return 'Smartphone / PC';
    }
  }

  isEmailValid(): boolean {
    if (!this.email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email.trim());
  }

  isFormValid(): boolean {
    return (
      this.firstName.trim().length > 0 &&
      this.lastName.trim().length > 0 &&
      this.isEmailValid() &&
      !!this.device
    );
  }

  getRegistrationWhatsAppLink(): string {
    const course = this.currentCourse;
    const devLabel = this.getDeviceLabel();
    const cleanFirst = this.firstName.trim();
    const cleanLast = this.lastName.trim();
    const cleanEmail = this.email.trim();

    // Standard structured message format that ewm-nest-js and humans can both process
    const rawMessage = [
      `START_TRIAL`,
      `Course: ${course.title} (${course.price})`,
      `First Name: ${cleanFirst}`,
      `Last Name: ${cleanLast}`,
      `Email: ${cleanEmail}`,
      `Device: ${devLabel}`,
      ``,
      `Hi Mahefasoa! I would like to start my Day 1 Free Trial for the "${course.title}" program on my ${devLabel}. No payment upfront today.`,
    ].join('\n');

    const text = encodeURIComponent(rawMessage);
    const phone = this.whatsappNumber ? this.whatsappNumber.replace(/[^0-9]/g, '') : '';
    return phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
  }

  startDayOneWhatsApp(): void {
    this.formSubmittedAttempt = true;
    if (!this.isFormValid()) {
      return;
    }
    window.open(this.getRegistrationWhatsAppLink(), '_blank');
  }

  getGoalLabel(): string {
    const item = this.challenges.find((c) => c.value === this.selectedGoalId);
    return item ? item.label : 'English coaching';
  }

  getWhatsAppLink(): string {
    const goalText = this.getGoalLabel();
    const namePart = this.name ? ` My name is ${this.name}.` : '';
    const notePart = this.message ? ` Note: ${this.message}` : '';
    const text = encodeURIComponent(
      `Hi Mahefasoa! I saw your website and would love to chat about improving my English.${namePart} My goal is: ${goalText}.${notePart}`
    );
    const phone = this.whatsappNumber ? this.whatsappNumber.replace(/[^0-9]/g, '') : '';
    return phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
  }

  openWhatsApp(): void {
    window.open(this.getWhatsAppLink(), '_blank');
  }

  onSubmit(): void {
    if (this.name && this.email) {
      this.submitted = true;
    }
  }

  scrollToSection(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
