// 03_subak set: Bali rice field (kits/subak). Props come from stage.ts subakProps(f).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useSubak, Field, Liang, type Subak} from '../../engine/kits/subak/subak';
import {subakProps, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useSubak();
type P = {d: Subak; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => { const p = subakProps(f); return (<><Field m={d} f={f} p={p} /><Liang m={d} f={f} p={p} /></>); };
export const SetAfter: React.FC<P> = () => null;
