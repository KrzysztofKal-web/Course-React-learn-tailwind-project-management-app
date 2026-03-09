import image from "../assets/no-projects.png"
import Button from "./Button.jsx"
export default function NoProjectSelected() {
  return (
    <div className="mt-24 text-center w-2/3">
        <img src={image} alt="image not working" className="h-16 w-16 object-contain mx-auto"/>
      <h1 className="text-xl font-bold text-stone-500 my-4"> No project selected.</h1>
      <p className="text-stone-400 mb-4">Please select project or add project</p>
      <p className="mt-8"><Button>Add project</Button></p>
    </div>
  );
}
