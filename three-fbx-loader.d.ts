declare module 'three/examples/jsm/loaders/FBXLoader.js' {
  import { Group, Loader, LoadingManager } from 'three';

  export class FBXLoader extends Loader<Group> {
    constructor(manager?: LoadingManager);
    load(
      url: string,
      onLoad: (object: Group) => void,
      onProgress?: (event: ProgressEvent<EventTarget>) => void,
      onError?: (event: unknown) => void,
    ): void;
    parse(buffer: ArrayBuffer | string, path: string): Group;
  }
}
