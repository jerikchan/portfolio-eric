import type { KaratProject } from '@/lib/karat-practice';
import { faiscoJiama } from './faisco-jiama';
import { funplus } from './funplus';
import { signerlabs } from './signerlabs';
import { visualEditor } from './visual-editor';
import { yiruo } from './yiruo';

export const karatProjects: KaratProject[] = [visualEditor, ...faiscoJiama, ...yiruo, ...funplus, ...signerlabs];
