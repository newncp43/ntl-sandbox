'use client';
const agentWorkFooter = () => {
    return (
        <div className="grid grid-cols-5">
          <div className="col-1 pr-2">
            <button
              onClick={() => console.log('click')}
              className={`px-4 py-2 w-full font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] text-blue-500 bg-white`}
              >
              Reassign
            </button>
          </div>
          <div className="col-2 pr-2">
            <button
              onClick={() => console.log('click')}
              className={`px-4 py-2 w-full font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] text-blue-500 bg-white`}
              >
              เพิ่ม OPP
            </button>
          </div>
          
          <div className="col-3 pr-2">
            <button
              onClick={() => console.log('click')}
              className={`px-8 py-2 w-full font-bold border border-red-500 rounded-lg hover:bg-red-600 hover:text-white min-w-[84px] text-red-500 bg-white`}
              >
              ยกเลิกงาน
            </button>
          </div>
          <div className="col-4 pr-2">
            <button
              onClick={() => console.log('click')}
              className={`px-8 py-2 w-full font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] text-blue-500 bg-white`}
              >
              ติดตาม
            </button>
          </div>
          <div className="col-5">
            <button
              onClick={() => console.log('click')}
              className={`px-8 py-2 w-full font-bold border border-blue-500 rounded-lg hover:bg-blue-600 hover:text-white min-w-[84px] text-blue-500 bg-white`}
              >
              ส่งสาขา
            </button>
          </div>
        </div>
    );
 }

export default agentWorkFooter;