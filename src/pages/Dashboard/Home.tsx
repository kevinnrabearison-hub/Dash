import CompteARebour from "../../components/dash/CompteARebour";
import NbElecteurs from "../../components/dash/NbElecteurs";
import PageMeta from "../../components/common/PageMeta";
import GraphDeVote from "../../components/dash/graphdeVote";

export default function Home() {
  return (
    <>
      <PageMeta title="Dashboard" description="dashboard" />

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* Les 2 premiers conteneurs dans NbElecteurs */}
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <NbElecteurs />

          <GraphDeVote />
        </div>

        {/* Compte à Rebours à droite */}
        <div className=" col-span-12 xl:col-span-5">
          <CompteARebour />
        </div>
        

                 
        
        
      </div>


      
    </>
  );
}
