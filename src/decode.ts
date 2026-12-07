import { GridDecoderService } from "./services/grid-decoder.service";
import { CHALLENGE_DATA } from "./data/challenge-data";

const service = new GridDecoderService();
const rows = service.decode(CHALLENGE_DATA);

console.log("Decoded message:\n");
rows.forEach((row) => console.log(row));
