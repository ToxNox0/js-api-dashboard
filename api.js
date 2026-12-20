export async function fetchUsers() {
    console.log("Loading.....")

    const cachedRaw= localStorage.getItem("users_cache");
    if(cachedRaw){
        try {
                const cached= JSON.parse(cachedRaw);
                if(Date.now() - cached.timestamp < 3600000){
            console.log("Loaded from cache");
            return cached.data;
           }
            }catch(err) {
            console.error(err)
        }
    }

    try{
        //this fetches
        const base = "https://jsonplaceholder." + "typicode.com";
        const response = await fetch(`${base}/users`);

        if(!response.ok){
           throw new Error(`Error to fetch : ${response.status}`);
           
        }

        //this converts the data into json so we can read
        const data = await response.json();
        localStorage.setItem("users_cache", JSON.stringify({ timestamp: Date.now(), data}));
        console.log("Success:",data);
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
    finally {
        console.log("Done")
    }
    
}
