// voice-to-survey using web speech API
// lets users dictate answers instead of typing
// only works in chrome/edge, firefox is being difficult as usual

export interface VoiceInputConfig {
  language: string;
  continuous: boolean;
  interimResults: boolean;
}

export const DEFAULT_VOICE_CONFIG: VoiceInputConfig = {
  language: 'en-US',
  continuous: false,
  interimResults: false,
};

export class VoiceInput {
  private recognition: any; // SpeechRecognition type is weird
  private isListening: boolean = false;
  private onResult: ((text: string) => void) | null = null;
  private onError: ((error: string) => void) | null = null;

  constructor(config: VoiceInputConfig = DEFAULT_VOICE_CONFIG) {
    // @ts-ignore - SpeechRecognition is not in standard types
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      throw new Error('Voice input not supported in this browser. Try Chrome or Edge.');
    }

    this.recognition = new SpeechRecognition();
    this.recognition.lang = config.language;
    this.recognition.continuous = config.continuous;
    this.recognition.interimResults = config.interimResults;

    this.recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join('');

      if (this.onResult) {
        this.onResult(transcript);
      }
    };

    this.recognition.onerror = (event: any) => {
      if (this.onError) {
        this.onError(event.error);
      }
    };

    this.recognition.onend = () => {
      this.isListening = false;
    };
  }

  start(onResult: (text: string) => void, onError?: (error: string) => void): void {
    if (this.isListening) return;

    this.onResult = onResult;
    this.onError = onError || null;

    try {
      this.recognition.start();
      this.isListening = true;
    } catch (err) {
      // sometimes it throws if already started
      console.warn('Voice input start failed:', err);
    }
  }

  stop(): void {
    if (!this.isListening) return;

    this.recognition.stop();
    this.isListening = false;
  }

  get listening(): boolean {
    return this.isListening;
  }
}
