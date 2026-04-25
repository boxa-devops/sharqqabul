import SimpleReferenceList from "./SimpleReferenceList";
import { StudyLanguageApi } from "../../Api/ReferenceApi";

export default function StudyLanguageList() {
    return (
        <SimpleReferenceList
            title="Ta'lim tillari"
            description="O'qish tillari ro'yxati"
            queryKey="ref-study-languages"
            api={StudyLanguageApi}
        />
    );
}
