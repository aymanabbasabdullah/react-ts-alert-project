import { Ban, BellRing, CloudCheck, Info, OctagonAlert } from "lucide-react";
import Alert from "./components/ui/Alert/Alert";

function App() {
  return (
    <div>
      <Alert
        type="alert-defuilt"
        title="Smothing Defuilt"
        description={
          <>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos soluta
            iste, quis, accusamus officia ducimus adipisci nostrum non dicta
            sequi, ut exercitationem. Dolorum voluptatibus asperiores
            <a href="#"> incidunt, pariatur quod nisi eos.</a>
          </>
        }
        icon={<BellRing size={20} />}
      />
      <Alert
        type="alert-error"
        title="Smothing Wrong"
        description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos soluta iste, quis, accusamus officia ducimus adipisci nostrum non dicta sequi, ut exercitationem. Dolorum voluptatibus asperiores incidunt, pariatur quod nisi eos."
        icon={<Ban size={20} />}
      />
      <Alert
        type="alert-success"
        title="Smothing Success"
        description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos soluta iste, quis, accusamus officia ducimus adipisci nostrum non dicta sequi, ut exercitationem. Dolorum voluptatibus asperiores incidunt, pariatur quod nisi eos."
        icon={<CloudCheck size={20} />}
      />
      <Alert
        type="alert-warning"
        title="Smothing Warning"
        description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos soluta iste, quis, accusamus officia ducimus adipisci nostrum non dicta sequi, ut exercitationem. Dolorum voluptatibus asperiores incidunt, pariatur quod nisi eos."
        icon={<OctagonAlert size={20} />}
      />
      <Alert
        type="alert-info"
        title="Smothing Informaion"
        description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos soluta iste, quis, accusamus officia ducimus adipisci nostrum non dicta sequi, ut exercitationem. Dolorum voluptatibus asperiores incidunt, pariatur quod nisi eos."
        icon={<Info size={20} />}
      />
      <Alert
        type="alert-error"
        title="Smothing Informaion"
        icon={<Info size={20} />}
        description={"aaaaaaaaaaaaaaaaaaaaaaaa"}
      >
        <h1>
          <a href="#">More Information</a>
        </h1>
        <h6>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ipsum
          incidunt beatae saepe enim? Voluptatum ipsa architecto totam
          <a href="#">
            {" "}
            voluptatibus amet doloribus iste aperiam soluta! Facilis sint earum
            dolorem minima quo.
          </a>
        </h6>
      </Alert>
    </div>
  );
}

export default App;
