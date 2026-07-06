import express from 'express';
import ffmpeg from 'fluent-ffmpeg';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).send(`fuck you my nigga`);
});

app.post('/process-video', (req, res) => {
    const inputFilePath = req.body.inputFilePath;
    const outputFilePath = req.body.outputFilePath;

    if ( !inputFilePath || !outputFilePath){
        return res.status(400).send(`Bad Request: Missing file path.`);
    }

    ffmpeg(inputFilePath)
        .outputOptions('-vf', 'scale=-1:360')
        .on('end', function() {
            console.log(`Processing video successfully`);
            res.status(200).send(`Processing video successfully`);
        })
        .on('error', function(err: any) {
            console.log(`An error occured: ` + err.message);
            res.status(500).send(`An error occured: ` + err.message);
        })
        .save(outputFilePath);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});