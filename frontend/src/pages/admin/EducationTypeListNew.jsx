import SimpleReferenceList from "./SimpleReferenceList";
import { EducationTypeApi } from "../../Api/ReferenceApi";

export default function EducationTypeListNew() {
    return (
        <SimpleReferenceList
            title="Bitirgan ta'lim turi"
            description="Maktab / Kollej / Litsey kabi ta'lim turlari"
            queryKey="ref-education-types"
            api={EducationTypeApi}
        />
    );
}
