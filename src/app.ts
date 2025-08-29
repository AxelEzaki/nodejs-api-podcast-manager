import * as http from "http";
import { getFilterEpisodes, getListEpisodes } from "./controllers/podcasts-controller"; 
import { Routes } from "./routes/routes";
import { HttpMethods } from "./utils/http-methods";

export const app = async (req: http.IncomingMessage, resp: http.ServerResponse) => {
    const [ baseUrl ] = req.url?.split("?") ?? [""]; //?? -> ou volta o segundo valor
    
    if(req.method === HttpMethods.GET && baseUrl === Routes.LIST){
        await getListEpisodes(resp);
    }
    if(req.method === HttpMethods.GET && baseUrl === Routes.FILTER){
        await getFilterEpisodes(req, resp);
    }
}