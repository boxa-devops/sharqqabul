import SimpleReferenceList from "./SimpleReferenceList";
import { StudyFormApi } from "../../Api/ReferenceApi";

export default function StudyFormListNew() {
    return (
        <SimpleReferenceList
            title="Ta'lim shakli"
            description="Kunduzgi / Sirtqi / Kechki / Masofaviy"
            queryKey="ref-study-forms"
            api={StudyFormApi}
        />
    );
}
