import { CheckService } from "../domains/use-cases/checks/checks-service";
import { CronService } from "./cron/cron-service";

export class Server {

    public static start() {
        console.log('Server started...');


        CronService.createJob(
            '*/5 * * * * *',
            () => {
                new CheckService(
                    () => console.log('seccess!'),
                    (error) => console.log(error)
                ).execute('https://google.com');
            }
        );

    }

}