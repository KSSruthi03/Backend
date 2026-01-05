const fs = require('fs')

fs.writeFile('./msgfile.txt', 'This is a Message File', (err) => {
    if (err) {
        return console.log(err);
    } else{
        console.log("Message File Created!")
    }

    fs.readFile('./msgfile.txt','utf8', (readErr, fileContent) => {
        if (readErr) throw readErr
        console.log(fileContent);

        fs.appendFile( './msgfile.txt', 'and filename is hello.txt',(appErr) => {
            if (appErr) throw appErr
        

        fs.readFile('./msgfile.txt', 'utf8', (readafterappenderr, updatedContent) => {
            if (readafterappenderr) throw readafterappenderr
              else console.log(updatedContent);

            

             fs.rename('./msgfile.txt','./msgfile0.1.txt', (renamerr) => {
                if (renamerr) throw renamerr
             })

              fs.unlink('./msgfile0.1.txt',( delerr) => {
                if (delerr) throw delerr
                console.log("File deleted");

             })
             })
        })
    })
})