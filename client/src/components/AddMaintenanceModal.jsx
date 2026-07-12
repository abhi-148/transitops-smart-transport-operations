import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";

function AddMaintenanceModal({
  open,
  onClose,
  onSuccess,
}) {

  const [vehicles, setVehicles] = useState([]);

  const [formData, setFormData] = useState({
    vehicle_id: "",
    maintenance_type: "",
    description: "",
    cost: "",
    maintenance_date: "",
  });

  useEffect(() => {

    if(open){

      api.get("/vehicles")
      .then((res)=>{

        setVehicles(
          res.data.data.filter(
            (v)=>v.status==="Available"
          )
        );

      });

    }

  },[open]);

  if(!open) return null;

  const handleChange=(e)=>{

    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });

  };

  const handleSubmit=async(e)=>{

    e.preventDefault();

    try{

      await api.post(
        "/maintenance",
        formData
      );

      toast.success("Maintenance Started");

      onSuccess();

      onClose();

    }

    catch(err){

      console.log(err);

      toast.error("Something went wrong");

    }

  };

  return(

<div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

<div className="bg-white w-[600px] rounded-xl p-6">

<h2 className="text-2xl font-bold mb-5">

Start Maintenance

</h2>

<form
onSubmit={handleSubmit}
className="space-y-4"
>

<select
name="vehicle_id"
value={formData.vehicle_id}
onChange={handleChange}
className="w-full border p-3 rounded"
required
>

<option value="">

Select Vehicle

</option>

{

vehicles.map(vehicle=>(

<option
key={vehicle.id}
value={vehicle.id}
>

{vehicle.registration_number}
-
{vehicle.vehicle_name}

</option>

))

}

</select>

<input
name="maintenance_type"
placeholder="Maintenance Type"
className="w-full border p-3 rounded"
onChange={handleChange}
required
/>

<textarea
name="description"
placeholder="Description"
className="w-full border p-3 rounded"
rows="3"
onChange={handleChange}
/>

<input
type="number"
name="cost"
placeholder="Cost"
className="w-full border p-3 rounded"
onChange={handleChange}
/>

<input
type="date"
name="maintenance_date"
className="w-full border p-3 rounded"
onChange={handleChange}
/>

<div className="flex justify-end gap-3">

<button
type="button"
onClick={onClose}
className="bg-gray-300 px-5 py-2 rounded"
>

Cancel

</button>

<button
className="bg-indigo-600 text-white px-5 py-2 rounded"
>

Start

</button>

</div>

</form>

</div>

</div>

  );

}

export default AddMaintenanceModal;