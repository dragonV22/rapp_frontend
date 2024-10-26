export type DocumentData = {
    id:number,
    title:string,
    type:string,
    size:number,
}

export type Log = {
    id: number,
    timestamp: string,
    action:string,
    user: string,
    question: string,
    answer: string,
    api_fee: number,
    number_of_token: number,
    response_time: number,
    accuracy: number,
    nice: number,
    bat: number,
}