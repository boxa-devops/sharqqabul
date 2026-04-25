from fastapi import HTTPException, status
from user_src.service.amo import update_lead_with_passport_data
from user_src.service import BasicCrud
from sharq_models.models import PassportData, AMOCrmLead  # type: ignore
from user_src.schemas.passport_data import (
    PassportDataBase,
    PassportDataCreate,
    PassportDataCreateRequest,
)
from sqlalchemy.ext.asyncio import AsyncSession
from user_src.core.config import settings


class PassportDataCrud(BasicCrud[PassportData, PassportDataBase]):
    def __init__(self, db: AsyncSession):
        super().__init__(db)

    async def create_passport_data(
        self,
        passport_data_item: PassportDataCreateRequest,
        user_id: int,
    ):
        existing_passport_data = await super().get_by_field(
            model=PassportData, field_name="user_id", field_value=user_id
        )
        if existing_passport_data:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Passport ma'lumotlari allaqachon mavjud",
            )

        passport_data_with_user = PassportDataCreate(
            user_id=user_id,
            **passport_data_item.model_dump(),
        )

        lead: AMOCrmLead = await self._get_lead(user_id)
        if lead:
            try:
                update_lead_with_passport_data(
                    deal_id=lead.lead_id,
                    contact_id=lead.contact_id,
                    passport_data=passport_data_with_user,
                    config_data=settings.amo_crm_config,
                )
                lead.contact_data = {
                    "jshshir": passport_data_with_user.jshshir,
                    "first_name": passport_data_with_user.first_name,
                    "last_name": passport_data_with_user.last_name,
                    "middle_name": passport_data_with_user.third_name,
                    "date_of_birth": str(passport_data_with_user.date_of_birth),
                    "gender": passport_data_with_user.gender,
                    "nationality": passport_data_with_user.nationality,
                    "passport_series_number": passport_data_with_user.passport_series_number,
                }
                await self.db.commit()
            except Exception as e:
                print(f"AMO lead update failed (non-fatal): {e}")

        return await super().create(
            model=PassportData, obj_items=passport_data_with_user
        )

    async def _get_lead(self, user_id: int):
        return await super().get_by_field(
            model=AMOCrmLead, field_name="user_id", field_value=user_id
        )

    async def get_passport_data_by_user_id(self, user_id: int):
        passport_data_info: PassportData = await super().get_by_field(
            model=PassportData, field_name="user_id", field_value=user_id
        )

        if not passport_data_info:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Pasport ma'lumotlari topilmadi",
            )
        if passport_data_info.user_id != user_id:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Foydalanuvchiga ushbu resursga kirishga ruxsat berilmagan",
            )

        return passport_data_info
