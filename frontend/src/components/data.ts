import {useMutation,useQuery,useQueryClient} from '@tanstack/react-query';
import {api} from '../services/api';
import {useSession} from '../store/session';
export function useData(){const user=useSession(s=>s.session?.user.id);return useQuery({queryKey:['snapshot',user],queryFn:api.snapshot,enabled:!!user,retry:false});}
export function useSave<T>(fn:(data:T)=>Promise<unknown>,onSuccess?:()=>void){const client=useQueryClient();return useMutation({mutationFn:fn,onSuccess:async()=>{await client.invalidateQueries({queryKey:['snapshot']});onSuccess?.();},onError:()=>{void client.invalidateQueries({queryKey:['snapshot']});}});}
