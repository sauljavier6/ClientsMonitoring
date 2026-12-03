import FlyerComponent from "../../../components/CustomerComponents/FlyerComponents/FlayerComponent";
import FormComponent from "../../../components/CustomerComponents/VisitComponents/FormComponent";


export default function FormPage() {


    return (
        <>  
        <FlyerComponent/>

        <div className="relative lg:-top-10">
        <FormComponent />
        </div>
        </>
    )
}