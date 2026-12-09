export type Status = 'ended' | 'running' | 'pending';
export type MemberState = 'completed' | 'inprogress' | 'pending';
export type Lang = 'en' | 'de';

export interface User { id: string; name: string; email: string }
export interface Task { id: string; title: string; status: Status; due: string; completedAt: string | null }
export interface Member { id: string; name: string; role: string; task: string; state: MemberState }
export interface Meeting { id: string; title: string; date: string; from: string; to: string }
export interface Dashboard {
  stats: { total: number; ended: number; running: number; pending: number };
  weekly: { date: string; value: number }[];
  meeting: Meeting | null;
}
