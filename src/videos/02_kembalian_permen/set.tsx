// 02_kembalian_permen set: modern minimarket + the drawer chamber (x=30). Props come from stage.ts miniProps(f).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMini, Shop, Chamber, type Mini} from '../../engine/kits/minimarket/minimarket';
import {miniProps, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMini();
type P = {d: Mini; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => { const p = miniProps(f); return (<><Shop m={d} f={f} p={p} /><Chamber m={d} f={f} p={p} /></>); };
export const SetAfter: React.FC<P> = () => null;
