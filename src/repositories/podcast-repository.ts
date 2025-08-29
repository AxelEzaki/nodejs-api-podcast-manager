import fs from "fs";
import path from "path";
import { PodcastModel } from "../models/podcast-model";

const pathData = path.join(__dirname, "../repositories/podcasts.json");

export const repositoryPodcasts = async (podCastName?: string): Promise<PodcastModel[]> => {
    const data = fs.readFileSync(pathData, "utf-8");
    let jsonFile = JSON.parse(data);

    if(podCastName && podCastName.trim() !== ""){
        jsonFile = jsonFile.filter((podcast: PodcastModel) => podcast.podcastName === podCastName);
    }

    return jsonFile;
}