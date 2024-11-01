export interface Log {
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
    bad: number,
}