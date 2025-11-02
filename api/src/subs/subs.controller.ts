import { Controller, Post, Body, Param, Get, Delete } from "@nestjs/common";
import { SubsService } from "./subs.service";

@Controller("subs")
export class SubsController {
  constructor(private readonly service: SubsService) {}

  @Post(":userId/activate/:planId")
  async activate(@Param("userId") userId: string, @Param("planId") planId: string) {
    return this.service.activate(userId, planId);
  }

  @Get(":userId/is-active")
  async isActive(@Param("userId") userId: string) {
    return { active: await this.service.isActive(userId) };
  }

  @Delete(":userId")
  async remove(@Param("userId") userId: string) {
    await this.service.remove(userId);
    return { ok: true };
  }
}
