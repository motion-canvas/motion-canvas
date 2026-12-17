import {describe, expect, it} from 'vitest';
import {Video} from '../Video';
import {mockScene2D} from './mockScene2D';

describe('Video', () => {
  mockScene2D();

  it('Requests remote media with CORS so frames stay exportable', () => {
    const video = (
      <Video src="https://media.example.com/clip.webm" />
    ) as Video;

    const element = (video as any).video() as HTMLVideoElement;

    expect(element.crossOrigin).toBe('anonymous');
  });
});
