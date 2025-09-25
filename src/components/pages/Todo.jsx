import { getDatabase, onValue, push, ref, set } from "firebase/database";
import { useEffect, useState } from "react";

const Todo = () => {

   const [task, setTask] = useState("");
   const [error, setError] = useState(false);

   const db = getDatabase();

   const [viewTask, setViewTask] = useState([]);

   const input = (e) => {
      setTask(e.target.value)
   }



   const handleSub = () => {
      if (!task) {
         setError("TAsk is missing")
      }
      // ++++++++++++++++++++++++++++++++++++++++++
      else {
         set(push(ref(db, 'todotask/')), {
            taskName: task,
         });
      }
   }

   useEffect(() => {
      const todotaskRef = ref(db, 'todotask/');
      // useEffect(() => {
      onValue(todotaskRef, (snapshot) => {
         // const data = snapshot.val();
         // updateStarCount(postElement, data);
         console.log(snapshot.val());
         let arr = [];
         snapshot.forEach((item) => {
            arr.push(item.val());
         })
         setViewTask(arr);
      }, []);
   })

   // })


   return (
      <section>
         <div className="max-w-[1320px] mt-[170px] m-auto">
            <h1 className="text-[44px] text-white text-center mb-15">Type anything you want </h1>
            <div className="flex  justify-center items-center  flex-col gap-5">
               <input onChange={input} type="text"
                  placeholder="Type here..."
                  className="w-full max-w-sm p-4 rounded-2xl border-none bg-[#e8e8e8] 
                 shadow-[20px_20px_60px_#c5c5c5,-20px_-20px_60px_#ffffff] 
                 transition duration-300 focus:outline-none 
                 focus:shadow-[inset_20px_20px_60px_#c5c5c5,inset_-20px_-20px_60px_#ffffff]"
               />
               <button onClick={handleSub} className='py-3.5 px-5 bg-amber-400 rounded-2xl text-white font-semibold'>Submit</button>
               {error && <div className="px-10 py-3.5 w-[260px] rounded-2xl mt-10  bg-red-500 text-white">
                  <span  >Credential can't be emty </span>
               </div>}
            </div>

            {viewTask.map((item) => (
               <>
                  <h3 className="text-white text-5xl ">{item.taskName}</h3>
               </>
            ))}


         </div>
      </section >
   )
}

export default Todo