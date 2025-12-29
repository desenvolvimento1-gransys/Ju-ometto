import Layouts from '@/layouts/store'
import Settings from '@/Settings/Page/store/index'
import ClearSale from '@/modules/ClearSale/store/index'
import Search from '@/modules/Search/store/index'
import BuyTogether from '@/modules/BuyTogether/store/index'
import Product from '@/modules/Product/store/index'
import Cart from '@/modules/Cart/store/index'
import Delivery from '@/modules/Delivery/store/index'
import User from '@/modules/User/store/index'
import Utils from '@/modules/Utils/store/index'
import People from '@/modules/People/store/index'
import Addressess from '@/modules/Addressess/store/index'
import Order from '@/modules/Order/store/index'
import Buy from '@/modules/Buy/store/index'
import Payment from '@/modules/Payment/store/index'
import CustomerComments from '@/modules/CustomerComments/store/index'
import FacebookApiConversion from '@/modules/Facebook/apiConversion/store/index'
import GoogleTagEvents from "../modules/GoogleTagEvents";
const modules = {
    Layouts,
    Settings,
    Search,
    Product,
    BuyTogether,
    Cart,
    Delivery,
    User,
    Utils,
    People,
    Addressess,
    Order,
    Buy,
    Payment,
    CustomerComments,
    FacebookApiConversion,
    ClearSale,
    GoogleTagEvents
}

const strict = false
export default {
    modules,
    strict
}