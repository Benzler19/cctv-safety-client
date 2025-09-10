import React, { useState, useEffect, useRef } from "react";
import { ProgressBar } from "primereact";
import { DeviceModel } from "../../models";
import { useHistory } from "react-router-dom";
import { Card, DataTable, InputText, Column, Button } from "primereact";
import { Menu } from "primereact/menu";
import Swal from "sweetalert2";

const device_model = new DeviceModel();
const View = () => {
  const [state, setState] = useState({
    loading: "",
    device: [],
    params: {
      pagination: { current: 1, pageSize: 10 },
      filters: {},
      sorters: {},
    },
    globalFilter: "",
    total: 0,
  });

  const history = useHistory();
  useEffect(() => {
    const fetchData = async (params = state.params) => {
      const device = await device_model.getDeviceBy({ params });
      setState({ ...state, device: device.data, total: device.total });
    };
    fetchData();
    return () => {};
  }, [state.params]);

  const header = () => (
    <div className="flex justify-between">
      <div>
        <InputText
          value={state.globalFilter}
          className="h-8 w-52 rounded-2xl  "
          placeholder="Search..."
          onInput={(e) => setState({ ...state, globalFilter: e.target.value })}
          onKeyPress={(e) => {
            e.code == "Enter" ? filter() : "";
            e.code == "NumpadEnter" ? filter() : "";
          }}
        />
        <i className="absolute pi pi-search -translate-x-8 translate-y-2 text-slate-500 opacity-50 "></i>
      </div>
      <Button
        className="h-8 "
        label="เพิ่มกล้อง"
        onClick={() => history.push(`/device/insert`)}
      />
    </div>
  );

  const filter = () => {
    let filters = {
      device_name: state.globalFilter,
    };
    const newPagination = {
      ...state.params.pagination,
      current: 1,
    };
    setState({
      ...state,
      params: { ...state.params, filters, pagination: newPagination },
    });
  };

  const formatStatus = (status) => {
    if (status != 1) {
      return <div className="text-red-500 text-sm"> ไม่ใช้งาน</div>;
    }
    return <div className="text-green-500 text-sm"> ใช้งาน</div>;
  };

  const menuRight = useRef(null);
  let items = [];
  items.push({
    label: "แก้ไขข้อมูล",
    icon: "pi pi-file-edit",
    command: () => {
      console.log("uuid now:", state.device_table_uuid);
      history.push(`/device/update/${state.device_table_uuid}`);
    },
  });

  items.push({
    label: "ลบข้อมูล",
    icon: "pi pi-times-circle",
    showCancelButton: true,
    command: () => {
      _onDelete(state.device_table_uuid);
    },
  });

  const _onDelete = (code) => {
    Swal.fire({
      title: `ลบข้อมูล !!`,
      text: `ยืนยันการลบข้อมูล !!`,
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        const res = await device_model.deleteDeviceById({
          device_table_uuid: code,
        });
        if (res.require) {
          Swal.fire({
            title: `ยืนยันการลบข้อมูล `,
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then((v) => {
            setState({ ...state, device_table_uuid: "" });
          });
        } else {
          Swal.fire({
            title: `ข้อมูลผิดพลาด`,
            text: `โปรดแจ้งผู้ดูแลระบบ กรุณารอสักครู่และลองใหม่อีกครั้ง`,
            icon: "error",
          });
        }
      }
      onabort;
    });
  };

    const onRowSelect = (e) => {
    const rowData = e.data;
    setState((prevState) => ({
      ...prevState,
      device_table_uuid: rowData.device_table_uuid,
    }));
    history.push(`/device/update/${rowData.device_table_uuid}`);
  };

  const RowActions = ({ row, onEdit, onDelete }) => {
    const menuRef = React.useRef(null);

    const items = [
      {
        label: "แก้ไขข้อมูล",
        icon: "pi pi-file-edit",
        command: () => onEdit(row),
      },
      {
        label: "ลบข้อมูล",
        icon: "pi pi-times-circle",
        command: () => onDelete(row),
      },
    ];

    return (
      <div className="flex gap-2">
        <Button
          className="text-black h-4 border-none"
          outlined
          icon="pi pi-ellipsis-v"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            menuRef.current?.toggle(e);
          }}
          aria-haspopup
        />
        <Menu model={items} popup ref={menuRef} popupAlignment="right" />
      </div>
    );
  };

  return (
    <div className="text-xl ">
      <label>จัดการกล้อง</label>
      <div>
        <Card className="min-h-[75vh] bg-slate-200/25 ">
          <div className="flex justify-end gap-4 py-2"></div>

          <DataTable
            value={state?.device}
            header={header}
            size="small"
            paginator
            rows={10}
            rowsPerPageOptions={[5, 10, 25]}
            globalFilter={state.globalFilter}
            tableStyle={{ minWidth: "50rem" }}
                      selectionMode="single"
          onRowSelect={onRowSelect}
          >
            <Column header="ลำดับ" body={(row, idx) => idx.rowIndex + 1} />
            <Column
              field="project_name"
              header="โครงการ"
              sortable
              style={{ width: "25%" }}
            ></Column>
            <Column
              field="device_name"
              header="ชื่อกล้อง"
              sortable
              style={{ width: "25%" }}
            ></Column>
            <Column
              field="site_name"
              header="ชื่อไซต์"
              sortable
              style={{ width: "25%" }}
            ></Column>
            <Column
              field="active_device"
              header="สถานะ"
              body={(rowData) => formatStatus(rowData.active_device)}
              sortable
              style={{ width: "10%" }}
            ></Column>
            <Column
              header="การจัดการ"
              body={(row) => (
                <RowActions
                  row={row}
                  onEdit={(data) =>
                    history.push(`/device/update/${data.device_table_uuid}`)
                  }
                  onDelete={(data) => _onDelete(data.device_table_uuid)}
                />
              )}
            />
          </DataTable>
        </Card>
      </div>
    </div>
  );
};

export default View;
