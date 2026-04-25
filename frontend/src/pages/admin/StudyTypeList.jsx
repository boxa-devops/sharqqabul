import SimpleReferenceList from "./SimpleReferenceList";
import { StudyTypeApi } from "../../Api/ReferenceApi";

export default function StudyTypeList() {
    return (
        <SimpleReferenceList
            title="Ta'lim turlari"
            description="Bakalavr / Magistr / Doktorantura"
            queryKey="ref-study-types"
            api={StudyTypeApi}
        />
    );
}
