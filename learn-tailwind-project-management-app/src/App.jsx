import Sidebar from "./components/Sidebar.jsx"
import NoProjectSelected from "./components/NoProjectSelected.jsx"
function App() {
return(<main className="h-screen my-8 flex gap-8">
<Sidebar/>
<NoProjectSelected/>
{/* <input type="text" className=' p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600' /> */}
{/* <p className="flex flex-col gap-1 my-4"></p> */}
{/* <menu className="flex items-center justify-end  whitespace-pre-wrap gap-4 my-4"></menu> */}
</main>);
}

export default App;
