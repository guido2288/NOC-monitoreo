interface CheckServiceUseCase {

    execute(url: string): Promise<boolean>

}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;


export class CheckService implements CheckServiceUseCase {

    constructor(
        private readonly successCalback : SuccessCallback,
        private readonly errorCalback : ErrorCallback,
    ) {

    }


    public async execute(url: string): Promise<boolean> {

        try {
            const req = await fetch(url);

            if (!req.ok) {
                throw new Error(`Error on check service ${url}`);
            }

            this.successCalback();

        } catch (error) {
            this.errorCalback( `${error}` )
            return false;
        }


        return true;
    }


}