// global.d.ts
interface Window {
  voiceflow?: {
    chat: {
      load: (options: {
        target: HTMLElement;
        verify: { projectID: string };
        url: string;
        versionID: string;
        voice: { url: string };
      }) => void;
      unload?: () => void;
    };
  };
}
