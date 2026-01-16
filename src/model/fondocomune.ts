import type Utente from "./user";

export class Transaction{
    customer: Utente | undefined;
    quota: number | undefined;
    date: string | undefined;
}

class FondoComuneModel {
    transactions: Transaction[] | undefined;
}


export default FondoComuneModel;