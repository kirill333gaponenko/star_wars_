import '../Contact.css'
import {useEffect, useState} from "react";
import {base_url, period_month} from "../utils/constants.js";

const Contact = () => {
    const [planets, setPlanets] = useState(() => JSON.parse(localStorage.getItem('planets')).payload);



    useEffect(() => {

        if (planets && ((Date.now() - planets.time) < period_month)) {
            fetch(`${base_url}/v1/planets`)
                .then(response => response.json())
                .then(data => {
                    setPlanets(data.map(item => item.name));
                    localStorage.setItem('planets', JSON.stringify({
                        payload: planets,
                        time: Date.now()
                    }));
                })

        }
    }, [planets]);

    return (
        <form className={" rounded-[5px] bg-white1 p-[20px] "} onSubmit={e => {
            e.preventDefault();
        }}>
            <label className={'w-full text-red '}>First Name
                <input className={'w-full p-4 border border-solid border-grey rounded-sm box-border mt-[6px] mb-[16px] resize-y '} type="text" name="firstname" placeholder="Your name.."/>
            </label>
            <label className={'w-full text-red '}>Last Name
                <input className={'w-full p-4 border border-solid border-grey rounded-sm box-border mt-[6px] mb-[16px] resize-y '} type="text" name="lastname" placeholder="Your last name.."/>
            </label>
            <label className={'w-full text-red '}>Planet
                <select className={'w-full p-4 border border-solid border-grey rounded-sm box-border mt-[6px] mb-[16px] resize-y '} name="planet">
                    {planets.map(item => <option value={item} key={item}>{item}</option>)}
                </select>
            </label>

            <label className={'w-full text-red '}>Subject
                <textarea className={'w-full p-4 border border-solid border-grey rounded-sm box-border mt-6 mb-16 resize-y h-[200px]'} name="subject" placeholder="Write something.."></textarea>
            </label>
            <button className={'bg-green text-white py-3 px-[20px] border-none rounded-sm cursor-pointer hover:bg-green1'} type="submit">Submit</button>
        </form>
    )
}

export default Contact;