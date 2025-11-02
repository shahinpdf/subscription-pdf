import { IsBoolean, IsInt, IsNotEmpty, IsPositive, IsString, Min } from 'class-validator';

export class CreatePlanDto {
  @IsString() @IsNotEmpty()
  slug: string;

  @IsString() @IsNotEmpty()
  title: string;

  @IsInt() @Min(1)
  durationDays: number;

  @IsInt() @IsPositive()
  priceToman: number;

  @IsBoolean()
  active: boolean;
}
