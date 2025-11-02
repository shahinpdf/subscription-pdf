"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ormconfig = void 0;
const user_entity_1 = require("../auth/entities/user.entity");
const plan_entity_1 = require("../plans/entities/plan.entity");
const subscription_entity_1 = require("../subs/entities/subscription.entity");
const file_entity_1 = require("../files/entities/file.entity");
const payment_entity_1 = require("../payments/entities/payment.entity");
exports.ormconfig = {
    type: 'postgres',
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT || 5432),
    database: process.env.POSTGRES_DB,
    username: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    entities: [user_entity_1.User, plan_entity_1.Plan, subscription_entity_1.Subscription, file_entity_1.FileEntity, payment_entity_1.Payment],
    synchronize: true,
};
//# sourceMappingURL=ormconfig.js.map