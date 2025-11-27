import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

// export class UpdateProductDto extends PartialType(CreateProductDto) {}

export class UpdateProductDto {
  @IsString()
  @IsOptional()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsOptional()
  price: number;
}
