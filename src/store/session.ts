import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import type {Session} from '../types';
type State={session:Session|null;setSession:(session:Session|null)=>void};
export const useSession=create<State>()(persist(set=>({session:null,setSession:session=>set({session})}),{name:`stockflow-session-${import.meta.env.VITE_API_URL?'api':'demo'}`}));
