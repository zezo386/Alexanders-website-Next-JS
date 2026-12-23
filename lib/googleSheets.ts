import { google } from "googleapis";
import { prisma } from "@/lib/prisma";

const googleProjectId = process.env.GOOGLE_PROJECT_ID;
const botEmail = process.env.SHEETS_SERVICE_EMAIL;
const SecretKey = process.env.SHEETS_PRIVATE_KEY;
const SpeardsheetID = process.env.SPREADSHEETID;

const auth = new google.auth.GoogleAuth({
    credentials: {
        project_id: googleProjectId,
        client_email: botEmail,
        private_key: SecretKey
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"]
});

const sheet = google.sheets({version:"v4", auth});

export async function updateSheet(){
    await sheet.spreadsheets.values.clear({
        spreadsheetId: SpeardsheetID!,
        range: "Sheet1"
    });

    const events = await prisma.event.findMany();

    await sheet.spreadsheets.values.update({
        spreadsheetId: SpeardsheetID,
        range: "Sheet1|A1",
        valueInputOption: "RAW",
        requestBody: {
            values: [events]
        }
    });

    const users = await prisma.user.findMany();
    var rowNum = 2;

    for (let user of users) {
        var rowValues = [];
        for (let event of events){
            let attended = await prisma.attend.findFirst({
                where: {userId: user.id, eventId: event.id}
            });

            if (attended){
                rowValues.push("x")
            }
            else {
                rowValues.push(" ")
            }
        }
        await sheet.spreadsheets.values.update({
            spreadsheetId: SpeardsheetID,
            range: `Sheet1!A${rowNum}`,
            valueInputOption: "RAW",
            requestBody: {
                values: [rowValues],
            }
        });
        rowNum++;
    }

}
