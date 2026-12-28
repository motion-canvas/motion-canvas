import {endScene, startScene} from '@motion-canvas/core';
import {afterAll, beforeAll, describe, expect, it} from 'vitest';
import {Video} from './Video';

describe('Video', () => {
  const scene = {
    logger: console,
    registerNode: () => ['test-node', () => {}],
    getView: () => ({}),
  };

  beforeAll(() => startScene(scene as any));
  afterAll(() => endScene(scene as any));

  it('requests the video with CORS enabled', () => {
    const node = new Video({src: 'https://example.com/video.mp4'});
    const video = (node as any).video() as HTMLVideoElement;

    expect(video.crossOrigin).toBe('anonymous');
  });
});
