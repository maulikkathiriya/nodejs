const fs = require('fs');


fs.writeFile('demo.txt', 'Hello Maulik\n', (err) => {
    if (err) throw err;
    console.log('File created successfully');

    
    fs.readFile('demo.txt', 'utf-8', (err, data) => {
        if (err) throw err;
        console.log('File contents:', data);

       
        fs.appendFile('demo.txt', 'This is appended text\n', (err) => {
            if (err) throw err;
            console.log('Text appended successfully');

           
            fs.readFile('demo.txt', 'utf-8', (err, updatedData) => {
                if (err) throw err;
                console.log('Updated file contents:', updatedData);
            });
        });
    });
});
