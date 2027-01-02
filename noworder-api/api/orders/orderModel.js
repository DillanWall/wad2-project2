import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const OrderSchema = new Schema({
    dish: { type: String, required: true },
    table: { type: Number, required: true },
    customer: { type: String, required: true },
    notes: String,
    done: Boolean,
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
},
    {
        timestamps: {
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    }
);

export default mongoose.model('Order', OrderSchema);