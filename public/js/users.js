document.getElementById('postUserForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    
    const diccionariostar={
        a: "Anakin",   b: "BobaFett", c: "Cody",     d: "Dooku",    e: "Ezra",
        f: "Finn",     g: "Greedo",   h: "Hera",     i: "IG88",     j: "Jabba",
        k: "KyloRen",  l: "Leia",     m: "Maul",     n: "Nute",     o: "ObiWan",
        p: "Padme",    q: "QuiGon",   r: "Rey",      s: "Sidious",  t: "Thrawn",
        u: "Utapau",   v: "Vader",    w: "Wicket",   x: "Xizor",    y: "Yoda",
        z: "ZamWesell",A: "ANAKIN",   B: "BOBAFETT", C: "CODY",     D: "DOOKU",    
        E: "EZRA",F: "FINN",     G: "GREEDO",   H: "HERA",     I: "IG88",     
        J: "JABBA" ,K: "KYLOREN",  L: "LEIA",     M: "MAUL",     N: "NUTE",     
        O: "OBIWAN", P: "PADME",    Q: "QUIGON",   R: "REY",      S: "SIDIOUS",  
        T: "THRAWN", U: "UTAPAU",   V: "VADER",    W: "WICKET",   X: "XIZOR",    
        Y: "YODA", Z: "ZAMWESELL","0": "BB8","1": "R2D2","2": "C3PO","3": "Chewbacca",
        "4": "Grievous","5": "Lando","6": "Jango","7": "Palpatine","8": "Phasma",
        "9": "CloneTrooper"
    };
    
    function incrip(pass) {
        let encrypted = "";
        const chars = Array.from(pass);

        for (let i = 0; i < chars.length; i++) {
            let ch = chars[i];
            encrypted += diccionariostar[ch] !== undefined ? diccionariostar[ch] : ch;
        }

        return encrypted;
    }

    let userPass = formData.get('password');
    let encryptedPassword = incrip(userPass);
    console.log(encryptedPassword);

    const data = {
        name: formData.get('name'),
        password: encryptedPassword
    };


    
    try {
        const response = await fetch('/sql/post-user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const message = await response.text();
        document.getElementById('postNoSqlResult').innerText = message;

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('postNoSqlResult').innerText = 'Error sending the form.';
    }
});









